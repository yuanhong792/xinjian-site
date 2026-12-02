const rooms = {
  handover: {
    title: '门店交接群', type: '群聊', initial: '交', color: 'cyan',
    messages: [
      { author: '小林', text: '晚班交接表更新了。工位 2 还有一项待复检。' },
      { outgoing: true, text: '收到。接班后我先复检，结果发群里。' },
      { author: '小林', file: '晚班交接表.xlsx' },
    ],
  },
  project: {
    title: '项目协作群', type: '群聊', initial: '项', color: 'violet',
    messages: [
      { author: '项目负责人', text: '安装排期已更新，等采购确认到货时间。' },
      { outgoing: true, text: '我和仓库确认，下午三点前在群里回复。' },
    ],
  },
  colleague: {
    title: '同事小林', type: '单聊', initial: '林', color: 'peach',
    messages: [
      { author: '小林', text: '上午的巡检记录方便发我一份吗？' },
      { outgoing: true, file: '上午巡检记录.xlsx' },
      { author: '小林', text: '收到了，我来跟进标出的问题。' },
    ],
  },
};

const threadButtons = [...document.querySelectorAll('[data-room]')];
const messages = document.querySelector('#messages');
const form = document.querySelector('#composer');
const field = document.querySelector('#message');
let selected = 'handover';

function element(tag, className, text) {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (text) item.textContent = text;
  return item;
}

function renderMessage(message) {
  const row = element('div', message.outgoing ? 'message outgoing' : 'message');
  if (message.author) row.append(element('span', 'message-author', message.author));
  const bubble = element('div', message.file ? 'bubble file-bubble' : 'bubble', message.text);
  if (message.file) {
    const icon = element('span', 'file-icon', '表');
    icon.setAttribute('aria-hidden', 'true');
    const label = element('span');
    label.append(element('b', '', message.file), element('small', '', '演示文件'));
    bubble.append(icon, label);
  }
  row.append(bubble);
  return row;
}

for (const button of threadButtons) {
  button.addEventListener('click', () => {
    if (selected === button.dataset.room) return;
    selected = button.dataset.room;
    const room = rooms[selected];
    for (const thread of threadButtons) thread.setAttribute('aria-pressed', String(thread === button));
    document.querySelector('#room-title').textContent = room.title;
    document.querySelector('#room-type').textContent = room.type;
    const avatar = document.querySelector('#room-avatar');
    avatar.textContent = room.initial;
    avatar.className = `avatar ${room.color}`;
    messages.replaceChildren(element('p', 'message-date', '今天'), ...room.messages.map(renderMessage));
    messages.scrollTop = messages.scrollHeight;
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = field.value.trim();
  if (!text) return;
  const message = { outgoing: true, text };
  rooms[selected].messages.push(message);
  messages.append(renderMessage(message));
  messages.scrollTop = messages.scrollHeight;
  form.reset();
  field.focus();
});
