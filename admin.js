(() => {
  const db = window.chopSupabase;
  const $ = (id) => document.getElementById(id);
  const tables = {
    menu: { table:'menu_items', target:'menuTable', title:'Food menu', fields:[
      ['name','Food name','text',true],['category_name','Category','text',true],['item_key','Legacy item key (optional)','text'],['description','Description','textarea'],['price','Price (GH₵)','number',true],['image_url','Photo URL','url'],['image_file','Upload photo','file'],['is_available','Available on website','checkbox'],['is_featured','Feature this item','checkbox'],['sort_order','Display order','number'],['state','Approval state','select',['approved','pending','draft','rejected']]
    ], columns:['name','price','is_available','state'] },
    deals: { table:'deals', target:'dealsTable', title:'CHOP specials', fields:[
      ['name','Deal name','text',true],['tagline','Script / short accent','text'],['description','Description','textarea'],['price','Deal price (GH₵)','number',true],['original_price','Original price (GH₵)','number'],['image_url','Photo URL','url'],['image_file','Upload photo','file'],['starts_at','Starts at','datetime-local'],['ends_at','Ends at','datetime-local'],['is_active','Active','checkbox'],['sort_order','Display order','number'],['state','Approval state','select',['approved','pending','draft','rejected']]
    ], columns:['name','price','is_active','state'] },
    hero: { table:'hero_slides', target:'heroTable', title:'Hero banners', fields:[
      ['eyebrow','Small label','text'],['title','Main headline','text',true],['description','Supporting text','textarea'],['image_url','Image URL','url'],['image_file','Upload image','file'],['cta_label','Button label','text'],['cta_url','Button link','text'],['sort_order','Slide order','number'],['is_active','Visible','checkbox'],['state','Approval state','select',['approved','pending','draft','rejected']]
    ], columns:['title','sort_order','is_active','state'] },
    posts: { table:'posts', target:'postsTable', title:'Posts & updates', fields:[
      ['title','Post title','text',true],['slug','URL slug','text',true],['excerpt','Short summary','textarea'],['body','Post content','textarea'],['image_url','Image URL','url'],['image_file','Upload image','file'],['state','Publishing state','select',['draft','pending','published','archived']]
    ], columns:['title','slug','state','published_at'] },
    sections: { table:'site_sections', target:'sectionsTable', title:'Website sections', fields:[
      ['section_key','Unique section key','text',true],['title','Section title','text',true],['section_type','Section type','text'],['content','Section content (JSON)','textarea'],['is_enabled','Enabled on website','checkbox'],['sort_order','Display order','number'],['state','Approval state','select',['approved','pending','draft','rejected']]
    ], columns:['title','section_key','is_enabled','state'] }
  };
  let currentUser = null, currentRole = 'customer', activeOrder = null, orderChannel = null;
  let toastTimer;
  const loadErrors = [];

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function notify(message) {
    $('toast').textContent = message; $('toast').classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').classList.remove('show'), 3000);
  }
  function showNotice(message) { $('notice').textContent = message; $('notice').hidden = !message; }
  function money(value) { return 'GH₵' + Number(value || 0).toFixed(2); }
  function date(value) { return value ? new Date(value).toLocaleString() : '—'; }
  function pill(value) { const v = String(value || '—').toLowerCase(); return '<span class="pill '+escapeHtml(v)+'">'+escapeHtml(v.replaceAll('_',' '))+'</span>'; }
  function empty(message) { return '<div class="empty-state">'+escapeHtml(message)+'</div>'; }

  async function requireStaff(session) {
    const { data, error } = await db.from('profiles').select('role,display_name').eq('id',session.user.id).single();
    if (error) throw new Error('Your staff profile is not ready. Ask the CHOP administrator to assign your role.');
    if (!['admin','editor','support'].includes(data.role)) throw new Error('This account does not have CHOP dashboard access.');
    currentUser = session.user; currentRole = data.role;
    $('userEmail').textContent = data.display_name || session.user.email;
    $('userRole').textContent = data.role.toUpperCase();
    $('loginScreen').hidden = true; $('dashboard').hidden = false;
    showNotice('');
    await loadAll();
    subscribeOrders();
  }
  async function init() {
    if (!db) { $('loginError').textContent = 'Supabase is not configured. Check supabase-config.js.'; return; }
    const { data } = await db.auth.getSession();
    if (data.session) {
      try { await requireStaff(data.session); } catch (e) { await db.auth.signOut(); $('loginError').textContent = e.message; }
    }
  }

  $('loginForm').addEventListener('submit', async (event) => {
    event.preventDefault(); $('loginError').textContent = '';
    const button = event.submitter; button.disabled = true; button.textContent = 'Signing in…';
    try {
      const { data, error } = await db.auth.signInWithPassword({ email:$('loginEmail').value.trim(), password:$('loginPassword').value });
      if (error) throw error;
      await requireStaff(data.session);
    } catch (e) { $('loginError').textContent = e.message || 'Unable to sign in.'; }
    finally { button.disabled = false; button.innerHTML = 'Sign in <span>→</span>'; }
  });
  $('signOutBtn').addEventListener('click', async () => { if (orderChannel) db.removeChannel(orderChannel); await db.auth.signOut(); location.reload(); });

  function switchView(name) {
    document.querySelectorAll('.nav-item').forEach(b => b.classList.toggle('active',b.dataset.view===name));
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('active',v.id==='view-'+name));
    $('pageTitle').textContent = ({overview:'Overview',orders:'Orders',menu:'Food menu',deals:'CHOP specials',hero:'Hero banners',posts:'Posts',sections:'Site sections',approvals:'Approvals',activity:'Activity log',settings:'Business settings',games:'CHOP Games'})[name] || name;
    if (name==='orders') loadOrders();
    if (name==='approvals') loadApprovals();
    if (name==='activity') loadActivity();
    if (name==='games') loadGameControls();
  }
  $('sideNav').addEventListener('click',e => { const b=e.target.closest('[data-view]'); if(b) switchView(b.dataset.view); });
  document.addEventListener('click',e => {
    const go=e.target.closest('[data-go]'); if(go) switchView(go.dataset.go);
    const add=e.target.closest('[data-add]'); if(add) openEditor(add.dataset.add);
    const refresh=e.target.closest('[data-action="refresh"]'); if(refresh) loadAll();
  });

  async function queryRows(table, order='created_at') {
    const {data,error}=await db.from(table).select('*').order(order,{ascending:false}).limit(150);
    if(error) throw error; return data || [];
  }
  async function safeQuery(table, order) {
    try { return await queryRows(table,order); }
    catch(e) { console.warn('CHOP dashboard query',table,e); loadErrors.push(table+': '+(e.message||'Unable to load')); return []; }
  }
  async function loadAll() {
    loadErrors.length=0;
    showNotice('Refreshing CHOP data…');
    const [orders,menu,deals,hero,posts,sections,approvals,activity,settings] = await Promise.all([
      safeQuery('orders'),safeQuery('menu_items','sort_order'),safeQuery('deals','sort_order'),safeQuery('hero_slides','sort_order'),
      safeQuery('posts'),safeQuery('site_sections','sort_order'),safeQuery('content_approvals','requested_at'),safeQuery('activity_logs'),
      db.from('site_settings').select('*').eq('id',1).maybeSingle()
    ]);
    $('statNew').textContent=orders.filter(o=>o.status==='new').length;
    const today=new Date(); const dayStart=new Date(today.getFullYear(),today.getMonth(),today.getDate());
    $('statToday').textContent=orders.filter(o=>new Date(o.created_at)>=dayStart).length;
    $('statMenu').textContent=menu.filter(m=>m.is_available).length;
    $('statApprovals').textContent=approvals.filter(a=>a.state==='pending').length;
    $('newOrderBadge').textContent=orders.filter(o=>o.status==='new').length||'';
    $('approvalBadge').textContent=approvals.filter(a=>a.state==='pending').length||'';
    renderOrders(orders.slice(0,6),'overviewOrders');
    renderOrders(orders,'ordersTable');
    renderCollection('menu',menu); renderCollection('deals',deals); renderCollection('hero',hero); renderCollection('posts',posts); renderCollection('sections',sections);
    renderApprovals(approvals.filter(a=>a.state==='pending'));
    renderActivity(activity);
    if(settings.error)loadErrors.push('Business settings: '+settings.error.message);
    if(settings.data) fillSettings(settings.data);
    showNotice(loadErrors.length?'Some dashboard data could not be loaded: '+loadErrors.join(' | '):'');
  }


  async function loadGameControls(){
    if(currentRole!=='admin'){$('gameRewardRequests').innerHTML=empty('Only an administrator can review game rewards.');$('saveGameSettings').disabled=true;return;}
    const [settings,requests]=await Promise.all([db.from('game_settings').select('*').eq('id',1).maybeSingle(),safeQuery('game_reward_requests','created_at')]);
    if(settings.error){$('gameRewardRequests').innerHTML=empty('Run migration 004_game_controls_and_reward_reviews.sql first: '+settings.error.message);return;}
    if(settings.data){
      const f=$('gameSettingsForm'),s=settings.data;
      ['games_enabled','catcher_enabled','frenzy_enabled','reward_requests_enabled','require_admin_approval'].forEach(n=>f.elements[n].checked=!!s[n]);
      f.elements.difficulty_level.value=s.difficulty_level||'hard';f.elements.max_reward_ghs.value=s.max_reward_ghs??5;f.elements.daily_reward_limit.value=s.daily_reward_limit??10;
    }
    renderGameRewardRequests(requests);
  }
  function renderGameRewardRequests(rows){
    if(!rows.length){$('gameRewardRequests').innerHTML=empty('No game reward requests yet.');return;}
    $('gameRewardRequests').innerHTML='<table class="data-table"><thead><tr><th>Player</th><th>Game / score</th><th>Requested</th><th>Status</th><th>Received</th><th>Review</th></tr></thead><tbody>'+
      rows.map(r=>'<tr><td><strong>'+escapeHtml(r.player_name)+'</strong><span class="subline">'+escapeHtml(r.phone)+'</span></td><td>'+escapeHtml(r.game_name)+'<span class="subline">Score: '+escapeHtml(r.claimed_score)+'</span></td><td><strong>'+money(r.requested_reward_ghs)+'</strong></td><td>'+pill(r.status)+'</td><td>'+escapeHtml(date(r.created_at))+'</td><td>'+(r.status==='pending'?'<div class="table-actions"><button class="small-btn" data-game-review="'+r.id+'" data-state="approved">Approve</button><button class="small-btn danger" data-game-review="'+r.id+'" data-state="rejected">Reject</button></div>':'—')+'</td></tr>').join('')+'</tbody></table>';
  }
  async function reviewGameReward(id,state){
    if(currentRole!=='admin'){notify('Only an administrator can review game rewards.');return;}
    const note=window.prompt(state==='approved'?'Optional approval note. Any reward must still be applied manually:':'Reason for rejecting this request:','');
    if(note===null)return;
    const {error}=await db.from('game_reward_requests').update({status:state,admin_note:note||null,reviewed_by:currentUser.id,reviewed_at:new Date().toISOString()}).eq('id',id).eq('status','pending');
    if(error){notify(error.message);return;}
    notify('Reward request '+state+'. No automatic discount has been applied.');await loadGameControls();
  }
  $('saveGameSettings').addEventListener('click',async()=>{
    if(currentRole!=='admin'){notify('Only an administrator can change game settings.');return;}
    const f=$('gameSettingsForm'),v=Object.fromEntries(new FormData(f).entries());
    const payload={id:1,games_enabled:f.elements.games_enabled.checked,catcher_enabled:f.elements.catcher_enabled.checked,frenzy_enabled:f.elements.frenzy_enabled.checked,
      difficulty_level:v.difficulty_level,reward_requests_enabled:f.elements.reward_requests_enabled.checked,
      max_reward_ghs:Math.min(5,Math.max(0,Number(v.max_reward_ghs||0))),daily_reward_limit:Math.min(100,Math.max(0,Number(v.daily_reward_limit||0))),
      require_admin_approval:f.elements.require_admin_approval.checked,updated_at:new Date().toISOString(),updated_by:currentUser.id};
    const {error}=await db.from('game_settings').upsert(payload,{onConflict:'id'});
    if(error)notify(error.message);else notify('CHOP Games settings saved.');
  });
  $('gameRewardRequests').addEventListener('click',e=>{const b=e.target.closest('[data-game-review]');if(b)reviewGameReward(b.dataset.gameReview,b.dataset.state);});

  function renderOrders(rows,target) {
    if(!rows.length){$(target).innerHTML=empty('No orders received yet. New website orders will appear here.');return;}
    const full=target==='ordersTable';
    $(target).innerHTML='<table class="data-table"><thead><tr><th>Order</th><th>Customer</th><th>Type</th><th>Total</th><th>Status</th><th>Received</th><th></th></tr></thead><tbody>'+
      rows.map(o=>'<tr><td><strong>'+escapeHtml(o.order_number)+'</strong><span class="subline">'+escapeHtml(o.customer_phone)+'</span></td><td>'+escapeHtml(o.customer_name)+'</td><td>'+escapeHtml(o.order_mode)+'</td><td><strong>'+money(o.total)+'</strong></td><td>'+pill(o.status)+'</td><td>'+escapeHtml(date(o.created_at))+'</td><td><button class="small-btn" data-order="'+o.id+'">Open</button></td></tr>').join('')+'</tbody></table>';
  }
  function renderCollection(key,rows) {
    const cfg=tables[key], target=$(cfg.target);
    if(!rows.length){target.innerHTML=empty('Nothing here yet. Use the button above to add the first record.');return;}
    const header=cfg.columns.map(c=>'<th>'+escapeHtml(c.replaceAll('_',' '))+'</th>').join('');
    target.innerHTML='<table class="data-table"><thead><tr>'+header+'<th>Updated</th><th>Actions</th></tr></thead><tbody>'+
      rows.map(row=>'<tr>'+cfg.columns.map(c=>'<td>'+(c==='state'||c==='is_available'||c==='is_active'||c==='is_enabled'?pill(c.startsWith('is_')?(row[c]?'yes':'no'):row[c]):c==='price'?money(row[c]):'<strong>'+escapeHtml(row[c])+'</strong>')+'</td>').join('')+
      '<td>'+escapeHtml(date(row.updated_at||row.created_at))+'</td><td><div class="table-actions"><button class="small-btn" data-edit="'+key+'" data-id="'+row.id+'">Edit</button>'+(key==='sections'?'<button class="small-btn" data-toggle-section="'+row.id+'" data-enabled="'+(row.is_enabled?'true':'false')+'">'+(row.is_enabled?'Pause':'Resume')+'</button>':'')+'<button class="small-btn danger" data-delete="'+key+'" data-id="'+row.id+'">Delete</button></div></td></tr>').join('')+'</tbody></table>';
  }

  function fieldMarkup(field,value) {
    const [name,label,type,required,options]=field;
    if(type==='checkbox') return '<label class="check-row wide"><input type="checkbox" name="'+name+'" '+(value?'checked':'')+'> '+escapeHtml(label)+'</label>';
    if(type==='file') return '<label class="wide">'+escapeHtml(label)+'<input type="file" name="'+name+'" accept="image/png,image/jpeg,image/webp"></label>';
    if(type==='select') {
      if(name==='state'&&currentRole!=='admin'&&['approved','published'].includes(value)) return '<label>Approval state<input value="'+escapeHtml(value)+' · administrator controlled" disabled></label>';
      const choices=Array.isArray(required)?required:(Array.isArray(options)?options:[]); const allowed=(name==='state'&&currentRole!=='admin')?choices.filter(v=>!['approved','published'].includes(v)):choices;
      const selected=value&&allowed.includes(value)?value:allowed[0];
      return '<label>'+escapeHtml(label)+'<select name="'+name+'">'+allowed.map(v=>'<option '+(v===selected?'selected':'')+' value="'+v+'">'+v+'</option>').join('')+'</select></label>';
    }
    if(type==='textarea') return '<label class="wide">'+escapeHtml(label)+'<textarea name="'+name+'" '+(required?'required':'')+'>'+escapeHtml(typeof value==='object'?JSON.stringify(value,null,2):value||'')+'</textarea></label>';
    return '<label class="'+(name==='description'||name==='body'||name==='excerpt'||name==='content'?'wide':'')+'">'+escapeHtml(label)+'<input type="'+(type==='number'?'number':type==='datetime-local'?'datetime-local':type==='url'?'url':'text')+'" name="'+name+'" value="'+escapeHtml(type==='datetime-local'&&value?value.slice(0,16):value??'')+'" '+(required?'required':'')+(type==='number'?' step="0.01" min="0"':'')+'></label>';
  }
  async function openEditor(key,id) {
    if(currentRole==='support'){notify('Your role is read-only for website content.');return;}
    const cfg=tables[key]; if(!cfg)return;
    let record={};
    if(id){const {data,error}=await db.from(cfg.table).select('*').eq('id',id).single();if(error){notify(error.message);return;}record=data;}
    $('dialogTitle').textContent=(id?'Edit ':'Add ')+cfg.title;
    $('editFields').innerHTML=cfg.fields.map(f=>fieldMarkup(f,record[f[0]])).join('');
    $('editForm').dataset.key=key; $('editForm').dataset.id=id||'';
    $('editForm').dataset.lockedState=currentRole!=='admin'&&['approved','published'].includes(record.state)?'true':'false';
    $('editDialog').showModal();
  }
  $('editForm').addEventListener('submit',async e=>{
    if(e.submitter?.value!=='save')return;
    e.preventDefault();
    const editor=e.currentTarget, saveButton=$('saveRecord'), saveStatus=$('editSaveStatus');
    saveButton.disabled=true; saveButton.textContent='Saving…';
    saveStatus.textContent='Saving your changes…'; saveStatus.dataset.state='loading';
    const key=editor.dataset.key, id=editor.dataset.id, cfg=tables[key], form=new FormData(editor), payload={};
    try{
      for(const f of cfg.fields){const [name,,type]=f;if(type==='file')continue;if(name==='state'&&editor.dataset.lockedState==='true')continue;let v=form.get(name);
        if(type==='checkbox')payload[name]=form.has(name);
        else if(type==='number')payload[name]=v===''?null:Number(v);
        else if(type==='textarea'&&name==='content'){payload[name]=v?JSON.parse(v):{};}
        else if(type==='datetime-local')payload[name]=v?new Date(v).toISOString():null;
        else payload[name]=v===''?null:v;
      }
      const file=form.get('image_file');
      if(file&&file.size){
        const ext=file.name.split('.').pop().toLowerCase(), path=key+'/'+crypto.randomUUID()+'.'+ext;
        const {error:uploadError}=await db.storage.from('chop-media').upload(path,file,{upsert:false,contentType:file.type});
        if(uploadError)throw uploadError;
        payload.image_url=db.storage.from('chop-media').getPublicUrl(path).data.publicUrl;
      }
      if(key==='posts'&&payload.state==='published')payload.published_at=new Date().toISOString();
      if(['menu','deals','hero','sections'].includes(key)&&payload.sort_order==null){
        const {data:last,error:sortError}=await db.from(cfg.table).select('sort_order').not('sort_order','is',null).order('sort_order',{ascending:false}).limit(1).maybeSingle();
        if(sortError)throw sortError;
        payload.sort_order=Number(last?.sort_order??-1)+1;
      }
      payload.updated_at=new Date().toISOString();
      let savedId=id, contentSaved=false;
      if(id){
        const {data:updated,error}=await db.from(cfg.table).update(payload).eq('id',id).select('id').maybeSingle();
        if(error)throw error;
        if(!updated?.id)throw new Error('No record was updated. Check your staff permissions and try signing in again.');
        contentSaved=true;
      } else {
        if(['menu','deals','hero'].includes(key))payload.created_by=currentUser.id;
        if(key==='posts')payload.author_id=currentUser.id;
        if(key==='sections')payload.updated_by=currentUser.id;
        const {data,error}=await db.from(cfg.table).insert(payload).select('id').single();
        if(error)throw error;
        savedId=data.id; contentSaved=true;
        editor.dataset.id=savedId;
      }
      try {
        if(payload.state==='pending'&&savedId){
          const entityType={hero:'hero_slide',menu:'menu_item',deals:'deal',posts:'post',sections:'site_section'}[key];
          const {data:existing,error:lookupError}=await db.from('content_approvals').select('id').eq('entity_type',entityType).eq('entity_id',savedId).eq('state','pending').limit(1);
          if(lookupError)throw lookupError;
          if(!existing?.length){
            const {error:approvalError}=await db.from('content_approvals').insert({entity_type:entityType,entity_id:savedId,requested_by:currentUser.id,state:'pending'});
            if(approvalError)throw approvalError;
          }
        }
      } catch(followUpError) {
        if(contentSaved){$('editDialog').close();notify('Content saved, but its approval request needs attention: '+(followUpError.message||'unknown error'));await loadAll();return;}
        throw followUpError;
      }
      $('editDialog').close();notify('Saved successfully.');await loadAll();
    }catch(err){
      const message=err?.message||'Unable to save this content. Please try again.';
      saveStatus.textContent='Save failed: '+message+' Your entries are still here; please do not close this form.';
      saveStatus.dataset.state='error';
      console.error('CHOP content save failed',key,err);
    }finally{
      saveButton.disabled=false; saveButton.textContent='Save changes';
    }
  });
  document.addEventListener('click',async e=>{
    const sectionToggle=e.target.closest('[data-toggle-section]');
    if(sectionToggle){
      if(currentRole==='support'){notify('Your role is read-only for website content.');return;}
      const nextEnabled=sectionToggle.dataset.enabled!=='true';
      sectionToggle.disabled=true;
      try{
        const {data,error}=await db.from('site_sections').update({is_enabled:nextEnabled,updated_by:currentUser.id,updated_at:new Date().toISOString()}).eq('id',sectionToggle.dataset.toggleSection).select('id').maybeSingle();
        if(error)throw error;
        if(!data?.id)throw new Error('No section was updated. Check your staff permissions.');
        notify(nextEnabled?'Section resumed on the website.':'Section paused on the website.');
        await loadAll();
      }catch(err){notify(err.message||'Unable to change section visibility.');sectionToggle.disabled=false;}
      return;
    }
    const edit=e.target.closest('[data-edit]');if(edit)openEditor(edit.dataset.edit,edit.dataset.id);
    const del=e.target.closest('[data-delete]');if(del){const cfg=tables[del.dataset.delete];if(!cfg){notify('Unknown content type.');return;}if(currentRole==='support'){notify('Your role is read-only for website content.');return;}if(!confirm('Delete this record? This cannot be undone.'))return;try{const {error}=await db.from(cfg.table).delete().eq('id',del.dataset.id);if(error)throw error;notify('Record deleted.');await loadAll();}catch(err){notify(err.message||'Unable to delete this record.');}}
    const order=e.target.closest('[data-order]');if(order)openOrder(order.dataset.order);
    const approval=e.target.closest('[data-approval]');if(approval)reviewApproval(approval.dataset.approval,approval.dataset.state);
  });

  async function loadOrders(){const {data,error}=await db.from('orders').select('*').order('created_at',{ascending:false}).limit(250);if(error){notify(error.message);return;}renderOrders(data||[],'ordersTable');}
  $('orderFilter').addEventListener('change',async()=>{const status=$('orderFilter').value;let q=db.from('orders').select('*').order('created_at',{ascending:false}).limit(250);if(status)q=q.eq('status',status);const {data,error}=await q;if(error)notify(error.message);else renderOrders(data||[],'ordersTable');});
  async function openOrder(id){
    const [{data:order,error},{data:items},{data:messages}]=await Promise.all([
      db.from('orders').select('*').eq('id',id).single(),db.from('order_items').select('*').eq('order_id',id),
      db.from('order_messages').select('*').eq('order_id',id).order('created_at')
    ]);
    if(error){notify(error.message);return;} activeOrder=order;
    $('orderDialogTitle').textContent=order.order_number+' · '+order.customer_name;
    $('orderDialogBody').innerHTML='<div class="order-meta"><p><b>'+escapeHtml(order.customer_phone)+'</b> · '+escapeHtml(order.order_mode)+' · '+money(order.total)+'</p><p>'+escapeHtml(order.delivery_address||'Customer pickup')+' '+escapeHtml(order.delivery_area||'')+'</p><p>'+escapeHtml(order.customer_notes||'No customer notes')+'</p><label>Order status<select id="detailOrderStatus">'+['new','accepted','preparing','ready','out_for_delivery','completed','cancelled'].map(s=>'<option value="'+s+'" '+(order.status===s?'selected':'')+'>'+s.replaceAll('_',' ')+'</option>').join('')+'</select></label><button class="small-btn" id="saveOrderStatus">Save status</button><hr><b>Items</b>'+((items||[]).map(i=>'<p>'+escapeHtml(i.item_name)+' × '+i.quantity+' <span style="float:right">'+money(i.line_total)+'</span></p>').join('')||'<p>No item details.</p>')+'<hr><b>Internal conversation notes</b>'+((messages||[]).map(m=>'<p class="subline">'+escapeHtml(m.sender_type)+' · '+escapeHtml(date(m.created_at))+'<br>'+escapeHtml(m.message)+'</p>').join('')||'<p class="subline">No notes yet.</p>')+'</div>';
    $('orderInternalNote').value='';
    $('replyPhoneNumber').value=order.customer_phone||'';
    $('replyTemplate').value='received';
    $('whatsappReplyText').value=replyMessage('received',order);
    $('orderDialog').showModal();
    $('saveOrderStatus').addEventListener('click',saveOrderStatus,{once:true});
  }
  async function saveOrderStatus(){
    const status=$('detailOrderStatus').value;const {error}=await db.from('orders').update({status,assigned_to:currentUser.id}).eq('id',activeOrder.id);
    if(error)notify(error.message);else{notify('Order status updated.');$('orderDialog').close();await loadAll();}
  }
  $('saveOrderNote').addEventListener('click',async e=>{
    e.preventDefault();if(!activeOrder)return;const message=$('orderInternalNote').value.trim();if(!message){notify('Write a note first.');return;}
    const {error}=await db.from('order_messages').insert({order_id:activeOrder.id,sender_type:'staff',sender_id:currentUser.id,channel:'internal',message});
    if(error)notify(error.message);else{notify('Internal note saved.');$('orderInternalNote').value='';openOrder(activeOrder.id);}
  });
  function replyMessage(template,order){
    const name=order.customer_name||'there', number=order.order_number||'your order';
    const messages={
      received:'Hello '+name+', CHOP has received your order '+number+'. Thank you! We will review it and update you shortly.',
      accepted:'Hello '+name+', good news! CHOP has accepted your order '+number+'. Thank you for ordering with us.',
      preparing:'Hello '+name+', your CHOP order '+number+' is now being prepared. We will keep you updated.',
      ready:'Hello '+name+', your CHOP order '+number+' is ready for pickup. Thank you!',
      delivery:'Hello '+name+', your CHOP order '+number+' is on its way. Thank you for your patience.',
      location:'Hello '+name+', please reply with your delivery location or a nearby landmark for CHOP order '+number+'. Thank you.',
      completed:'Hello '+name+', your CHOP order '+number+' has been completed. Thank you for choosing CHOP!',
      custom:''
    };
    return messages[template]??messages.received;
  }
  function normaliseReplyPhone(value){
    let digits=String(value||'').replace(/\D/g,'');
    if(digits.startsWith('0'))digits='233'+digits.slice(1);
    else if(digits.length===9)digits='233'+digits;
    if(digits.length<8||digits.length>15)return null;
    return digits;
  }
  $('replyTemplate').addEventListener('change',()=>{
    if(!activeOrder)return;
    if($('replyTemplate').value!=='custom')$('whatsappReplyText').value=replyMessage($('replyTemplate').value,activeOrder);
  });
  function openCustomerReply(channel){
    if(!activeOrder)return;
    const phone=normaliseReplyPhone($('replyPhoneNumber').value);
    const message=$('whatsappReplyText').value.trim();
    if(!phone){notify('Enter a valid customer phone number, including the country code if needed.');return;}
    if(!message){notify('Write a message to the customer first.');return;}
    const url=channel==='sms'
      ?'sms:+'+phone+'?body='+encodeURIComponent(message)
      :'https://wa.me/'+phone+'?text='+encodeURIComponent(message);
    window.open(url,'_blank','noopener');
  }
  $('openWhatsAppReply').addEventListener('click',()=>openCustomerReply('whatsapp'));
  $('openSmsReply').addEventListener('click',()=>openCustomerReply('sms'));

  async function loadApprovals(){const {data,error}=await db.from('content_approvals').select('*').eq('state','pending').order('requested_at',{ascending:false});if(error){$('approvalsTable').innerHTML=empty(error.message);return;}renderApprovals(data||[]);}
  function renderApprovals(rows){if(!rows.length){$('approvalsTable').innerHTML=empty('No pending approvals.');return;}
    $('approvalsTable').innerHTML='<table class="data-table"><thead><tr><th>Content type</th><th>Record ID</th><th>Requested</th><th>Actions</th></tr></thead><tbody>'+rows.map(a=>'<tr><td>'+escapeHtml(a.entity_type)+'</td><td><span class="subline">'+escapeHtml(a.entity_id)+'</span></td><td>'+escapeHtml(date(a.requested_at))+'</td><td><button class="small-btn" data-approval="'+a.id+'" data-state="approved">Approve</button> <button class="small-btn danger" data-approval="'+a.id+'" data-state="rejected">Reject</button></td></tr>').join('')+'</tbody></table>';
  }
  async function reviewApproval(id,state){
    if(currentRole!=='admin'){notify('Only an administrator can approve or reject content.');return;}
    const {data:approval,error}=await db.from('content_approvals').select('*').eq('id',id).single();if(error){notify(error.message);return;}
    const map={hero_slide:'hero_slides',menu_item:'menu_items',deal:'deals',post:'posts',site_section:'site_sections'};
    const publishState=approval.entity_type==='post'&&state==='approved'?'published':(state==='approved'?'approved':'rejected');
    const contentPatch={state:publishState};
    if(publishState==='published')contentPatch.published_at=new Date().toISOString();
    const {error:updateError}=await db.from(map[approval.entity_type]).update(contentPatch).eq('id',approval.entity_id);
    if(updateError){notify(updateError.message);return;}
    const {error:approvalError}=await db.from('content_approvals').update({state,reviewed_by:currentUser.id,reviewed_at:new Date().toISOString()}).eq('id',id);
    if(approvalError)notify(approvalError.message);else{notify('Approval updated.');await loadAll();}
  }
  async function loadActivity(){const {data,error}=await db.from('activity_logs').select('*').order('created_at',{ascending:false}).limit(200);if(error){$('activityTable').innerHTML=empty(error.message);return;}renderActivity(data||[]);}
  function renderActivity(rows){if(!rows.length){$('activityTable').innerHTML=empty('No activity has been logged yet.');return;}
    $('activityTable').innerHTML='<table class="data-table"><thead><tr><th>Action</th><th>Content</th><th>Record</th><th>When</th></tr></thead><tbody>'+rows.map(a=>'<tr><td>'+pill(a.action)+'</td><td>'+escapeHtml(a.entity_type)+'</td><td>'+escapeHtml(a.entity_id)+'</td><td>'+escapeHtml(date(a.created_at))+'</td></tr>').join('')+'</tbody></table>';
  }

  function fillSettings(s){
    const f=$('settingsForm');for(const [key,value] of Object.entries(s)){if(f.elements[key])f.elements[key].value=Array.isArray(value)?value.join(', '):value??'';}
    f.elements.hours_week.value=s.opening_hours?.monday_saturday||'08:00-23:00';
    f.elements.hours_sunday.value=s.opening_hours?.sunday||'10:00-21:00';
  }
  $('saveSettings').addEventListener('click',async()=>{
    if(currentRole!=='admin'){notify('Only an administrator can change business settings.');return;}
    const f=$('settingsForm'),v=Object.fromEntries(new FormData(f).entries());
    const payload={business_name:v.business_name,tagline:v.tagline,whatsapp_number:v.whatsapp_number,phone_number:v.phone_number,location:v.location,
      delivery_areas:v.delivery_areas.split(',').map(x=>x.trim()).filter(Boolean),delivery_fee:Number(v.delivery_fee||0),
      free_delivery_threshold:Number(v.free_delivery_threshold||0),announcement:v.announcement||null,
      opening_hours:{monday_saturday:v.hours_week||'08:00-23:00',sunday:v.hours_sunday||'10:00-21:00'},updated_by:currentUser.id};
    const {data,error}=await db.from('site_settings').update(payload).eq('id',1).select('id').maybeSingle();
    if(error)notify(error.message);
    else if(!data?.id)notify('No settings were updated. Check that your account has administrator access.');
    else notify('Business settings saved.');
  });

  function subscribeOrders(){
    if(orderChannel)db.removeChannel(orderChannel);
    orderChannel=db.channel('chop-admin-orders').on('postgres_changes',{event:'*',schema:'public',table:'orders'},()=>loadAll()).subscribe();
  }
  init().catch(e=>{console.error(e);$('loginError').textContent=e.message||'Unable to connect.';});
})();