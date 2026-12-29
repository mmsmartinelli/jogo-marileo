# Divulgação dos jogos: AdMob próprio e Google Ads (29/12/2026)

**Resumo**
1. **Campanha própria no AdMob: não fazer agora.** O Google não exibe essa campanha em app voltado a criança, e é assim que marcamos os anúncios do Race Cities.
2. O quadro "Mais jogos da Mariléo" (sessões 10, 11 e 12) faz o mesmo trabalho, grátis, sem Google e sem coletar dados.
3. **Google Ads no iPhone: esperar.** O Google pede um medidor dele (ou de parceiro) dentro do jogo. Isso acaba com o "Dados não coletados" da loja.
4. Dá para contar downloads sem rastrear com o **link de campanha da Apple**, já no quadro próprio.
5. Se quiser pagar, há 3 testes com teto: **R$ 150, R$ 450 ou R$ 1.500**, só com o Harbor e só no Brasil.
6. Custo por download no Google Ads, iPhone, Brasil: **não sei**. Só achei referência de outra fonte: de R$ 4,29 a R$ 17,97.
7. A partir de 01/01/2027, cada R$ 100 em anúncio deve custar perto de **R$ 114,60**.

> **Decidido em 29/12/2026:** só o quadro próprio por 30 dias, gasto zero. O resto está parado (ver "Decisão do Marcos").
>
> É só plano. Nenhuma conta criada, nenhum gasto, nenhum anúncio ligado. Fontes no fim, lidas em 29/12/2026. "⚠️" = não consegui confirmar.

---

## Situação dos três jogos

| Jogo | Onde está | Idade na loja | Pode anunciar o quê, hoje |
|---|---|---|---|
| Race Cities | App Store, só Brasil | 9+ | só faz sentido para quem está no Brasil |
| Mariléo Harbor | App Store, 145 países (sem EUA e sem União Europeia) | 4+ | melhor candidato: já está em mais países |
| Mariléo Fun Park | em revisão na Apple | 9+ (Brasil A10) | nada, até ser aprovado e publicado |

Ponto de partida do Race Cities (STATUS, 10/12 a 18/12): 304 impressões na loja, 2 visitas à página, 0 downloads. Pagar para trazer gente antes de melhorar isso é arriscado.

---

## Parte 1. Campanha própria no AdMob (um jogo anuncia o outro)

**O que é:** um anúncio seu, no espaço de anúncio do seu próprio app. É grátis [A1].

### O problema
- O Google escreve que campanhas do AdMob não são exibidas em apps que têm criança como público, e que o app fica sem nenhuma impressão [A2].
- A página de metas repete: pedido vindo de app ou tráfego infantil não recebe a campanha [A3].
- O código de anúncios do Race Cities marca **todo** pedido como de criança (`ios/MarileoKart/GameAds.swift`, trava 1 do [plano](MONETIZACAO.md)).
- Então, com a proteção ligada, a campanha própria apareceria **zero vezes**. Tirar a proteção só para isso: **não recomendo**.

### O que precisaria estar ligado
1. Conta AdMob (pessoa física) com uma conta Google Ads associada e dados de cobrança em dia [A2].
2. O jogo que **mostra** o anúncio cadastrado, na loja e aprovado pelo AdMob. Antes disso a exibição é limitada [A4].
3. O pacote de anúncios do Google dentro desse jogo, com um bloco de anúncio real. Hoje nenhum dos três apps da loja tem isso.
4. Anúncio **ligado** nesse jogo. Não existe campanha própria com anúncio desligado.

### O que mudaria em privacidade e idade
- **Privacidade:** sai o "Dados não coletados" na App Store; muda também a página de privacidade, no mesmo dia. Vale mesmo que só apareçam anúncios seus, porque o pacote do Google está no app.
- **Idade:** responder de novo a classificação etária da Apple, contando a propaganda. ⚠️ Não conferi se a nota muda.
- **Risco de aparecer anúncio de terceiros:** a meta "100% das impressões" tem prioridade, mas o Google avisa que isso não garante todas as exibições [A3]. ⚠️ Não achei como garantir "só os meus".
- **Países:** no Race Cities, propaganda só no Brasil (decisão de 27/12). Para Harbor e Fun Park isso ainda não foi decidido.

### Ordem, se um dia fizer sentido
1. Quadro próprio no ar nos jogos, com contagem de downloads (Parte 2, "Como medir").
2. Decidir ligar propaganda de verdade, pelo dinheiro dela, e não pela campanha própria. Precisa do OK do Marcos no dia.
3. Conta AdMob, app cadastrado e aprovado.
4. Versão nova com privacidade e ficha trocadas no mesmo dia.
5. Só então criar a campanha própria. Se o jogo continuar marcado como infantil, **parar aqui: ela não aparece**.

---

## Parte 2. Google Ads para baixar o jogo no iPhone (pago)

### O que o Marcos precisaria ter
| Item | O que o Google diz |
|---|---|
| Perfil de pagamento | CPF ou CNPJ. Pessoa física confirma CPF e data de nascimento; CPF em situação regular [B1] |
| Pagamento | Cartão, ou **Pix** se a conta for pré-paga, com endereço no Brasil e em reais. Boleto indisponível para conta nova [B2] |
| Verificação | Quando o Google pedir: documento com foto (RG, CNH ou passaporte) [B3] |
| Nome público | Nome e localização do anunciante aparecem no anúncio; o endereço não [B3] |
| Custo extra | 2,9% a partir de 01/01/2027, descontado do saldo pré-pago [B4]. CBS e IBS à parte: o Google simula 11,4%. Juntos, R$ 100 viram cerca de R$ 114,60 [B4, B5] |

⚠️ Não achei o valor mínimo de recarga nem a regra de devolução do saldo que sobra. Ver na tela antes de pagar.

### O que muda no jogo
- Para criar campanha de app, o Google pede integração com o **Google Analytics for Firebase** ou um medidor parceiro [B6]. ⚠️ Não achei página dizendo que funciona sem isso no iPhone.
- O Firebase cria um código para cada instalação, mede telas e sessões e deduz a região pelo IP [B7]. A ficha "Dados não coletados" e as páginas de privacidade teriam de mudar.
- É a mesma troca da Parte 1: por isso a recomendação é esperar.

### País e idade
- **País e idioma:** dá para escolher [B6]. Começar **só Brasil, português**. Nunca incluir país onde o jogo não está na loja.
- **Idade:** ⚠️ as páginas de campanha de app que li não mostram opção para limitar por idade. Não prometer que "só adulto vê".
- **Crianças e adolescentes:** o Google desliga a personalização para menores [B8]. No Brasil, o ECA Digital proíbe perfilar criança para publicidade (Lei 15.211/2025, arts. 22 e 26).
- **O que cabe a nós:** anúncio sem "para crianças", sem personagem chamando para baixar e sem usar lista de jogadores.

### Como medir sem rastrear
1. **Link de campanha da Apple** (melhor opção): um link da loja com um código por lugar. A Apple mostra visitas e primeiros downloads de cada código, a partir de 5 no período; vale o download em até 24 h [C1]. A página não pede nada dentro do jogo.
   - Serve para o quadro próprio, o site e o Instagram. Códigos do quadro: `quadro-kart`, `quadro-harbor` e `quadro-funpark`.
   - ⚠️ Não achei se a campanha de app do Google aceita esse link.
2. **Antes e depois:** anotar os downloads por país no App Store Connect 14 dias antes e comparar durante o teste. É simples, mas não prova de onde veio cada um.
3. **AdAttributionKit**, da Apple: conta instalação de anúncio sem o aviso de rastreamento [C2]. Quem usa é a rede de anúncios, então depende da montagem com o Google.

### Quanto custa um download
- **Google Ads, iPhone, Brasil: não sei.** Não achei fonte.
- **Referência mais próxima** (AppsFlyer, 3º trimestre de 2026, iPhone, Brasil; não diz quais redes nem se é só tráfego pago) [D1], com dólar a R$ 5,65 (23/12/2026) [D2]:

| Tipo de jogo | US$ | R$ | Jogo nosso parecido |
|---|---|---|---|
| Simulação | 0,76 | 4,29 | Harbor e Fun Park |
| Ação | 1,33 | 7,51 | talvez Race Cities |
| Combinar peças | 3,18 | 17,97 | nenhum; serve de pior caso |
| Corrida | não consta | não sei | Race Cities |

### Verba menor que a recomendada
- O Google recomenda verba diária de **50 vezes** o custo por download [B9]. Com R$ 4,29, seriam **R$ 215 por dia**.
- Com menos, o anúncio aparece de forma irregular e a campanha pode ficar "limitada pelo orçamento" [B10].
- O Google aprende com cerca de **100 downloads**; mexer antes atrapalha [B10]. A R$ 4,29, são uns R$ 430 de anúncio, ou R$ 490 com os acréscimos.
- Esperar, então: resultado lento, custo por download mais alto e conclusão fraca.

### Três testes com teto (Harbor, só Brasil)

O **teto é o total que sai do bolso**, já com os 14,6% de acréscimos. As faixas são conta minha sobre a referência acima, **não são previsão do Google**.

| | A. Mínimo | B. Médio | C. Maior |
|---|---|---|---|
| **Teto total** | **R$ 150** | **R$ 450** | **R$ 1.500** |
| Sobra para anúncio | R$ 131 | R$ 393 | R$ 1.309 |
| Verba por dia | R$ 13 | R$ 26 | R$ 65 |
| Duração | 10 dias | 15 dias | 20 dias |
| Parte da verba recomendada | 6% | 12% | 30% |
| Downloads, se custar R$ 4,29 | cerca de 30 | cerca de 91 | cerca de 305 |
| Downloads, se custar R$ 7,51 | cerca de 17 | cerca de 52 | cerca de 174 |
| Downloads, se custar R$ 17,97 | cerca de 7 | cerca de 22 | cerca de 73 |
| O que ensina | se a conta e a medição funcionam | primeira ideia do custo | custo mais confiável |

**Como o teto fica preso**
- Conta **pré-paga**: pôr só o valor do teto, uma vez, e não ligar recarga automática. Acabou o saldo, os anúncios param [B11]. ⚠️ Não achei garantia escrita de que nunca passa um pouco do saldo.
- Não confiar só na verba diária: num dia o Google pode gastar até o **dobro** dela [B12].
- Marcar data de fim na campanha.

**Parar na hora se:**
1. o saldo acabar ou chegar a data de fim;
2. gastar **um terço do teto** com menos de 5 downloads a mais que o normal;
3. na metade do teto, o download custar mais de **R$ 18**;
4. aparecer país errado, reclamação de pais ou aviso da Apple ou do Google.

**Não aumentar no meio.** Terminou, compara, e só então decide outro teste. O jogo não tem renda hoje: esse dinheiro **não volta**, compra só aprendizado e jogadores.

### Alternativa que vale comparar: anúncio da própria Apple
- O **Apple Ads Basic** cobra só por instalação, com preço máximo e verba mensal escolhidos por você. O Brasil está na lista [E1, E2].
- Vantagem provável: as páginas que li não pedem nada dentro do jogo. ⚠️ Falta confirmar isso, a idade mínima do público e as formas de pagamento no Brasil.
- Se um dia for pagar, eu conferiria esta **antes** do Google Ads.

---

## Ordem recomendada
1. Quadro próprio nos três jogos, com link de campanha da Apple.
2. Medir 30 dias e melhorar a página do Race Cities na loja.
3. Se quiser pagar: comparar Apple Ads e Google Ads e escolher **um** teste com teto.
4. AdMob só quando a decisão for ligar propaganda de verdade.

## Decisão do Marcos (29/12/2026, no chat do Diretor: "2. a")
- **Escolhido:** só o quadro próprio, com o link de campanha da Apple, por **30 dias** e gasto zero.
- **Quando começa a contar:** no dia em que a primeira versão com o quadro estiver na loja, não em 29/12. Data de início: _a preencher_.
- **Códigos combinados:** `quadro-kart`, `quadro-harbor` e `quadro-funpark`.
- **Parados:** Apple Ads, Google Ads e campanha no AdMob. Voltar a qualquer um pede nova decisão dele.

---

## Fontes (lidas em 29/12/2026)
- **A1** support.google.com/admob/answer/6162747 · **A2** support.google.com/admob/answer/6231370
- **A3** support.google.com/admob/answer/9152820 · **A4** support.google.com/admob/answer/9989980 e /10564477
- **B1** support.google.com/google-ads/answer/14886971 · **B2** support.google.com/google-ads/answer/2375433
- **B3** support.google.com/adspolicy/answer/9703665 e /9872280 (Brasil)
- **B4** support.google.com/google-ads/answer/18857390 (2,9% e a simulação de 11,4%)
- **B5** paraibabusiness.com.br, 24/11/2026 (imprensa; os R$ 114,60). Outra reportagem, abcdoabc.com.br, 07/12/2026, fala em CBS de 11,3%: a alíquota final pode mudar
- **B6** support.google.com/google-ads/answer/6247380 e /12575501 · **B7** support.google.com/analytics/answer/10285841
- **B8** support.google.com/adspolicy/answer/15416897 · **B9** support.google.com/google-ads/answer/9176652 e /6167162
- **B10** support.google.com/google-ads/answer/14104492 · **B11** support.google.com/google-ads/answer/2375432
- **B12** support.google.com/google-ads/answer/2375423
- **C1** developer.apple.com/help/app-store-connect/view-app-analytics/manage-campaigns
- **C2** developer.apple.com/app-store/ad-attribution
- **D1** appsflyer.com/blog/measurement-analytics/gaming-app-market-benchmarks-q3 (sem data de publicação)
- **D2** brasil61.com, fechamento de 23/12/2026: R$ 5,6476 (resultado de busca)
- **E1** ads.apple.com/app-store/basic · **E2** ads.apple.com/app-store/countries-and-regions
- ECA Digital: Lei 15.211/2025, fonte F11 em [MONETIZACAO.md](MONETIZACAO.md)
