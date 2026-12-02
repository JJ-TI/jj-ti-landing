const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');
const { runInNewContext } = require('node:vm');

const source = readFileSync(join(__dirname, '../../js/form.js'), 'utf8');
const validFields = {
  name: ' Persona de prueba ',
  company: 'Empresa de prueba',
  phone: '00000000',
  email: 'prueba@example.test',
  message: 'Consulta sintética & con signos ?',
};

function loadForm({ fields = validFields, needs = ['Soporte TI'], isValid = true } = {}) {
  const listeners = new Map();
  let needFocused = false;
  const form = {
    reportValidity: () => isValid,
    addEventListener: (name, listener) => listeners.set(name, listener),
    querySelector: (selector) => {
      if (selector === '[name="needs"]') {
        return { focus: () => { needFocused = true; } };
      }
      assert.equal(selector, '.diagnosis-fields');
      return { disabled: true };
    },
  };
  const status = {};
  const requestLink = {
    hidden: true,
    removeAttribute(name) { delete this[name]; },
    focus() {},
  };
  const elements = new Map([
    ['[data-diagnosis-form]', form],
    ['[data-form-status]', status],
    ['[data-whatsapp-request]', requestLink],
    ['[data-contact-whatsapp]', { href: 'https://wa.me/00000000?text=saludo-previo' }],
  ]);
  runInNewContext(source, {
    document: {
      querySelector: (selector) => elements.get(selector),
      querySelectorAll: () => [],
    },
    window: { URLSearchParams: require('node:url').URLSearchParams, location: { search: '' } },
    FormData: class {
      get(key) { return fields[key]; }
      getAll() { return needs; }
    },
    URL,
  });

  return {
    status,
    requestLink,
    emit: (name) => listeners.get(name)(),
    needFocused: () => needFocused,
    submit: () => {
      let prevented = false;
      listeners.get('submit')({ preventDefault: () => { prevented = true; } });
      assert.equal(prevented, true);
    },
  };
}

test('una consulta válida prepara el enlace sin ejecutar el envío nativo', () => {
  const { submit, requestLink, status } = loadForm();
  submit();
  const prepared = new URL(requestLink.href);
  assert.equal(prepared.origin, 'https://wa.me');
  assert.equal(prepared.pathname, '/00000000');
  assert.equal(prepared.searchParams.getAll('text').length, 1);
  const message = prepared.searchParams.get('text');
  assert.match(message, /^Nombre: Persona de prueba$/m);
  assert.match(message, /^Correo: prueba@example\.test$/m);
  assert.match(message, /^Detalle: Consulta sintética & con signos \?$/m);
  assert.equal(requestLink.hidden, false);
  assert.match(status.textContent, /todavía no se ha enviado/);
});

test('una consulta sin necesidades conserva el enlace oculto y enfoca la selección', () => {
  const { submit, requestLink, status, needFocused } = loadForm({ needs: [] });
  submit();
  assert.equal(requestLink.hidden, true);
  assert.equal(requestLink.href, undefined);
  assert.equal(needFocused(), true);
  assert.match(status.textContent, /Selecciona al menos una necesidad/);
});

test('la validación nativa y los campos en blanco impiden preparar el enlace', () => {
  for (const options of [{ isValid: false }, { fields: { ...validFields, message: '  ' } }]) {
    const { submit, requestLink } = loadForm(options);
    submit();
    assert.equal(requestLink.hidden, true);
    assert.equal(requestLink.href, undefined);
  }
});

test('editar, cambiar o reiniciar el formulario elimina el enlace preparado', () => {
  const { submit, emit, requestLink, status } = loadForm();
  for (const event of ['input', 'change', 'reset']) {
    submit();
    assert.equal(requestLink.hidden, false);
    emit(event);
    assert.equal(requestLink.hidden, true);
    assert.equal(requestLink.href, undefined);
    assert.equal(status.textContent, '');
  }
});
