(() => {
  const $ = (id) => document.getElementById(id);
  const home = $('homeView');
  const meeting = $('meetingView');
  const frame = $('meetingFrame');
  const nameInput = $('displayName');
  const roomInput = $('roomName');
  const roomTitle = $('meetingTitle');

  function cleanRoomName(value) {
    // Extract room name from a Jitsi URL, or normalize a user-entered room name.
    let candidate = String(value || '').trim();
    try {
      if (/^https?:\/\//i.test(candidate)) {
        const url = new URL(candidate);
        candidate = url.pathname.split('/').filter(Boolean).pop() || '';
      }
    } catch (_) {}
    candidate = candidate.replace(/[^\p{L}\p{N}_-]/gu, '-').replace(/-+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
    return candidate;
  }
  function makeRoom() {
    const words = ['open','friends','talk','meet','club','hello'];
    const randomWord = words[Math.floor(Math.random() * words.length)];
    const suffix = Math.random().toString(36).slice(2, 8);
    return `elia-${randomWord}-${suffix}`;
  }
  function startMeeting(room) {
    const userName = (nameInput.value.trim() || 'Guest').slice(0, 40);
    if (!room) { alert('لطفاً یک نام معتبر برای اتاق وارد کن.'); return; }
    roomTitle.textContent = room;
    const safeRoom = encodeURIComponent(room);
    const safeName = encodeURIComponent(userName);
    // Free public Jitsi service. It is not a private/self-hosted server.
    frame.src = `https://meet.jit.si/${safeRoom}#userInfo.displayName=${safeName}&config.prejoinPageEnabled=false`;
    home.classList.add('hidden');
    meeting.classList.remove('hidden');
    history.replaceState(null, '', `#room=${encodeURIComponent(room)}`);
    document.title = `${room} | Elia Meet`;
  }
  function leaveMeeting() {
    frame.src = 'about:blank';
    meeting.classList.add('hidden');
    home.classList.remove('hidden');
    history.replaceState(null, '', location.pathname + location.search);
    document.title = 'Elia Meet | جلسه آنلاین';
  }
  $('createBtn').addEventListener('click', () => startMeeting(makeRoom()));
  $('joinBtn').addEventListener('click', () => {
    const room = cleanRoomName(roomInput.value);
    if (!room) { roomInput.focus(); alert('نام اتاق یا لینک جلسه را وارد کن.'); return; }
    startMeeting(room);
  });
  roomInput.addEventListener('keydown', (event) => { if (event.key === 'Enter') $('joinBtn').click(); });
  $('leaveBtn').addEventListener('click', leaveMeeting);
  $('copyLinkBtn').addEventListener('click', async () => {
    const link = location.origin + location.pathname + `#room=${encodeURIComponent(roomTitle.textContent)}`;
    try { await navigator.clipboard.writeText(link); $('copyLinkBtn').textContent = 'لینک کپی شد ✓'; }
    catch (_) { prompt('لینک جلسه را کپی کن:', link); }
    setTimeout(() => $('copyLinkBtn').textContent = 'کپی لینک دعوت', 2200);
  });
  // Allow direct opening a room URL, e.g. site/#room=room-name
  const match = location.hash.match(/^#room=(.+)$/);
  if (match) {
    try { startMeeting(cleanRoomName(decodeURIComponent(match[1]))); } catch (_) {}
  }
})();
