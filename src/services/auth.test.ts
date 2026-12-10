import { getSession, login, logout, register } from './auth';

const SESSION_KEY = 'petcare.session';

describe('servicio de autenticación (simulado)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it('getSession devuelve null si no hay sesión guardada', () => {
    expect(getSession()).toBeNull();
  });

  it('getSession devuelve null si lo guardado no es JSON válido', () => {
    localStorage.setItem(SESSION_KEY, '{roto');
    expect(getSession()).toBeNull();
  });

  it('login guarda la sesión con el usuario sin espacios', async () => {
    const promesa = login('  leo  ', 'clave123');
    await vi.advanceTimersByTimeAsync(350);
    await expect(promesa).resolves.toEqual({ username: 'leo' });
    expect(getSession()).toEqual({ username: 'leo' });
  });

  it('login rechaza usuario vacío', async () => {
    const promesa = login('   ', 'clave123');
    const resultado = expect(promesa).rejects.toThrow('Usuario o contraseña incorrectos.');
    await vi.advanceTimersByTimeAsync(350);
    await resultado;
    expect(getSession()).toBeNull();
  });

  it('login rechaza contraseña vacía', async () => {
    const promesa = login('leo', '');
    const resultado = expect(promesa).rejects.toThrow();
    await vi.advanceTimersByTimeAsync(350);
    await resultado;
  });

  it('register guarda nombre, usuario y correo limpios', async () => {
    const promesa = register({
      fullName: ' Leonardo Guzmán ',
      username: ' leo ',
      email: ' leo@correo.com ',
      password: 'clave123',
    });
    await vi.advanceTimersByTimeAsync(450);
    const usuario = await promesa;
    expect(usuario).toEqual({ username: 'leo', fullName: 'Leonardo Guzmán', email: 'leo@correo.com' });
    expect(getSession()).toEqual(usuario);
  });

  it('register no guarda la contraseña', async () => {
    const promesa = register({ fullName: 'Leo', username: 'leo', email: 'a@b.co', password: 'secreta' });
    await vi.advanceTimersByTimeAsync(450);
    await promesa;
    expect(localStorage.getItem(SESSION_KEY)).not.toContain('secreta');
  });

  it('si localStorage falla, el login funciona igual en memoria', async () => {
    const espia = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('sin espacio');
    });
    const promesa = login('leo', 'clave');
    await vi.advanceTimersByTimeAsync(350);
    await expect(promesa).resolves.toEqual({ username: 'leo' });
    espia.mockRestore();
  });

  it('logout borra la sesión', () => {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ username: 'leo' }));
    logout();
    expect(getSession()).toBeNull();
  });

  it('logout no falla si localStorage no está disponible', () => {
    const espia = vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {
      throw new Error('bloqueado');
    });
    expect(() => logout()).not.toThrow();
    espia.mockRestore();
  });
});
