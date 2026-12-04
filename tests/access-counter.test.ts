import test from 'node:test';
import assert from 'node:assert/strict';
import {mountAccessCounter} from '../src/access-counter';

class ElementStub {
  children: ElementStub[] = [];
  listeners: Record<string, () => void> = {};
  attributes: Record<string, string> = {};
  hidden = false;
  textContent = '';
  referrerPolicy = '';
  href = '';
  alt = '';
  srcWrites: string[] = [];
  constructor(public tag: string) {}
  get ownerDocument() { return {createElement: (tag: string) => new ElementStub(tag)}; }
  set src(value: string) { this.srcWrites.push(value); }
  setAttribute(name: string, value: string) { this.attributes[name] = value; }
  addEventListener(name: string, callback: () => void) { this.listeners[name] = callback; }
  replaceChildren(...children: ElementStub[]) { this.children = children; }
}
const production = {protocol: 'https:', hostname: 'sidineyr.github.io', pathname: '/math/'};
const mount = (host: ElementStub, location = production) => mountAccessCounter(host as unknown as HTMLElement, location);

test('trocar idioma ou aula não solicita outra imagem de contagem', () => {
  const host = new ElementStub('aside');
  const update = mount(host);
  const image = host.children.find(node => node.tag === 'img')!;
  for (const lang of ['pt-BR', 'en', 'es', 'pt-BR'] as const) update(lang);
  assert.equal(image.srcWrites.length, 1);
  assert.equal(new URL(image.srcWrites[0]).pathname, '/sidineyr.github.io/math.svg');
  assert.equal(image.referrerPolicy, 'no-referrer');
  assert.match(host.children.find(node => node.tag === 'p' && !node.attributes.role)!.textContent, /não são pessoas únicas/);
  assert.equal(host.children.find(node => node.tag === 'a')!.href, 'https://hits.sh/sidineyr.github.io/math/');
});

test('prévia e outras páginas nunca carregam o contador público', () => {
  for (const location of [
    {...production, hostname: 'localhost'},
    {...production, hostname: 'preview.example'},
    {...production, pathname: '/'},
    {...production, protocol: 'http:'}
  ]) {
    const host = new ElementStub('aside');
    mount(host, location)('en');
    assert.equal(host.hidden, true);
    assert.equal(host.children.length, 0);
  }
});

test('falha do serviço apresenta erro sem falso zero nem repetição de envio', () => {
  const host = new ElementStub('aside');
  const update = mount(host);
  const image = host.children.find(node => node.tag === 'img')!;
  const error = host.children.find(node => node.attributes.role === 'status')!;
  image.listeners.error();
  update('es');
  assert.equal(image.hidden, true);
  assert.equal(error.hidden, false);
  assert.equal(error.textContent, 'Contador temporalmente no disponible.');
  assert.equal(image.srcWrites.length, 1);
});
