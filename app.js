function checkPassword(value) {
  return value.length >= 8 && /[^A-Za-z0-9]/.test(value);
}
document.querySelector('#check').addEventListener('click', () => {
  const value = document.querySelector('#password').value;
  document.querySelector('#result').textContent = checkPassword(value) ? 'Пароль принят' : 'Пароль слишком короткий';
});
