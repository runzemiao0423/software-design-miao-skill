import {card} from '../src/components.mjs';
/** Content first; descriptions and actions are supplied only when actually needed. */
export function contentPage({title,content,actions}={}){if(!title)throw Error('ҳ����Ҫ��ȷ����');const main=document.createElement('main');main.className='miao-ui miao-stack';const h1=document.createElement('h1');h1.textContent=title;main.append(h1);if(actions)main.append(actions);if(content)main.append(card(content));return main;}
