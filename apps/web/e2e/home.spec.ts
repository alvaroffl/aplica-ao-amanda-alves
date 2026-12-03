import { expect, test } from '@playwright/test';
import { expectAccessible } from './helpers';

test('página inicial da clínica: marca, procedimentos e avaliação gratuita', async ({ page }) => {
  await page.goto('/?intro=0');
  await expect(page).toHaveTitle('Amanda Alves | Estética Avançada');
  await expect(page.getByRole('img', { name: 'Amanda Alves', exact: true })).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Beleza elevada à sua forma mais autêntica.' }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Micro Sobrancelha', level: 3 })).toBeVisible();
  await expectAccessible(page);

  await page.getByRole('link', { name: 'Agendar Avaliação Gratuita' }).first().click();
  await expect(page).toHaveURL(/\/agendar\?servico=avaliacao/);
  await expect(page.getByText('Passo 2 de 4')).toBeVisible();
  await expect(page.getByText('Avaliação gratuita').first()).toBeVisible();
});

test('site: menu leva às páginas da clínica, procedimentos, espaço e contato', async ({ page }) => {
  await page.goto('/?intro=0');
  // no celular o menu fica num painel lateral; no computador, no topo
  const openMenu = page.getByRole('button', { name: 'Abrir menu' });
  for (const [link, heading, url] of [
    ['A clínica', 'A clínica', /\/a-clinica$/],
    ['Procedimentos', 'Procedimentos', /\/procedimentos$/],
    ['O espaço', 'O espaço', /\/o-espaco$/],
    ['Contato', 'Contato', /\/contato$/],
  ] as const) {
    if (await openMenu.isVisible()) await openMenu.click();
    await page
      .getByRole('navigation', { name: 'Menu principal' })
      .filter({ visible: true })
      .getByRole('link', { name: link })
      .click();
    await expect(page).toHaveURL(url);
    await expect(page.getByRole('heading', { name: heading, level: 1 })).toBeVisible();
    await expect(page).toHaveTitle(`${heading} | Amanda Alves | Estética Avançada`);
    await expectAccessible(page);
  }
});

test('abertura de ouro: toca na primeira visita e pode ser pulada', async ({ page }) => {
  await page.goto('/?intro');
  const skip = page.getByRole('button', { name: 'Pular animação' });
  await expect(skip).toBeVisible();
  await skip.click();
  await expect(skip).toBeHidden();
  await expect(
    page.getByRole('heading', { name: 'Beleza elevada à sua forma mais autêntica.' }),
  ).toBeVisible();
  // na mesma visita, voltar ao início não repete a abertura
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Pular animação' })).toHaveCount(0);
});
