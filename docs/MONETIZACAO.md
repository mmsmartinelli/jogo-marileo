# Monetização do Race Cities — plano para o CEO

Escrito em 13/11/2026 e **atualizado em 26/12/2026 para o plano sem advogado** (agente Monetização). Linguagem simples, de propósito.
Convenções: **[F#]** = fonte na lista do fim (consultadas em 13/11/2026, salvo onde houver outra data). **⚠️ não verificado** = não consegui confirmar em fonte confiável; trate como hipótese. Marcas dentro do jogo são fictícias; parcerias reais acontecem só por fora (cartão de patrocinador, loja, mídia kit).
**Este texto não é parecer jurídico nem contábil**, e nenhum profissional o revisou.

---

## 0. Plano em vigor (decisões do CEO até 27/12/2026)

- **Sem advogado e sem contador.** O CEO ouviu os riscos e assumiu.
- **Só propaganda do Google no começo.** Compras dentro do app ficam para depois.
- **AdMob como pessoa física.**
- **iPhone/iPad primeiro.** O Android está adiado até o CEO retomar.
- **Patrocinador local** só depois de ter jogadores.
- **Quando ligar (decidido em 27/12/2026):** numa atualização, depois que a Apple aprovar a versão sem propaganda.
- **Países:** hoje o jogo está **só na App Store do Brasil** (conferido pelo Diretor em 27/12/2026, 07:14; decisão de lançamento de 13/11/2026). O CEO disse em 27/12/2026 que quer o jogo **grátis no mundo todo**: abrir os países é uma mudança, tratada pelo Diretor com ele.
- **Propaganda, quando ligar, só no Brasil** (CEO, 27/12/2026, no chat do Diretor). Fora do Brasil o jogo é grátis e sem propaganda.
- **Site sempre sem propaganda**, nem do Google nem de patrocinador (CEO, 27/12/2026). Já configurado: `providers.web: []`.
- **Ligar propaganda real pede um OK próprio do CEO**, no dia. Hoje está desligada (`enabled: false`).

**Como baixamos o risco sem advogado (travas fixas):**
1. Todo anúncio sem personalização, com tratamento de criança e classificação G (já no código dos apps).
2. Nada de "assista e ganhe", caixa-surpresa ou compra.
3. Nada de anúncio na sala online, durante a corrida ou depois da 1ª corrida; no máximo um a cada 2 corridas.
4. App fora da categoria "Crianças" e sem "para crianças" nos textos da loja.
5. Política de privacidade nova e formulário da loja trocados **no mesmo dia** em que a propaganda real ligar.
6. Bloquear no painel do AdMob: apostas, álcool, namoro, política e outras categorias sensíveis.
7. **Condição antes de ligar:** se a loja já estiver aberta em outros países, a trava por país no app do iPhone precisa **existir e estar testada**. Hoje não existe (3.6).
8. Se a loja ou o Google reclamarem: `enabled: false` e versão nova, antes de discutir.

**Riscos aceitos (continuam existindo; ninguém os confirmou):**

| Risco | O que pode acontecer | O que fazemos |
|---|---|---|
| A Apple achar que o app é "principalmente para crianças" (diretrizes 1.3 e 5.1.4) | Recusar a versão com anúncio | Trava 4; responder à revisão; se insistirem, lançar sem anúncio |
| LGPD art. 14: consentimento dos pais para os dados que o SDK do Google coleta | Reclamação ou processo | Travas 1 e 5; dizer com clareza o que o Google coleta |
| ECA Digital: anúncio e modo online com crianças (arts. 21, 22 e 26). ⚠️ Não analisei o texto completo | Multa (art. 35) | Travas 1 a 3; aviso de segurança no online, que já existe |
| COPPA (EUA) e regras da Europa | Exigências de fora do Brasil | Fora do Brasil, jogo sem propaganda (trava 7). O modo online continua valendo lá |
| Imposto sobre o que o AdMob pagar | Cobrança com multa | Seção 5 |

---

## 1. Resumo (10 linhas)

1. Renda realista só com anúncio, em jogo infantil: **centavos por jogador**. Com 1.000 jogadores ativos por dia, algo como **R$ 60 a R$ 400 por mês**; com 10.000, **R$ 600 a R$ 4.000** (premissas na seção 2.1; os valores de eCPM são hipótese, não medida).
2. Por isso, nos primeiros meses o objetivo é **aprender e provar audiência**, não "viver do jogo". A conta de loja (Apple US$ 99/ano + Google US$ 25 uma vez) já consome o que 1.000 jogadores/dia rendem em anúncio.
3. Caminho mais curto: **(a)** ligar o AdMob no iPhone, com as travas da seção 0 e o OK do CEO; **(b)** medir 2 a 4 semanas; **(c)** testar 1 portal (CrazyGames ou Poki) para ganhar público; **(d)** só com jogadores, piloto com 1 a 3 comércios locais.
4. Patrocínio local paga mais por exibição que o Google, mas **só vale se medirmos** (hoje a contagem fica no aparelho de cada jogador) e **só com anúncio feito para adultos**, não para crianças (Resolução 163 do Conanda; seção 4).
5. Segunda fonte, mais para frente (compras estão adiadas pelo CEO): **"remover anúncios"** (compra única) e **personagens/visuais de preço fixo**. **Nunca "caixa-surpresa"**: o ECA Digital proíbe em jogo que crianças acessam (art. 20) [F11].
6. Lojas: no Brasil o Google Play segue em 15% até US$ 1 mi/ano e 30% depois (a nova tabela chega ao Brasil só até 30/09/2027) [F1][F2]; a Apple anunciou em 18/06/2026 taxa de 10% para quem está no Small Business Program, 21% para os demais, mais 5% de processamento (⚠️ detalhes: confira a tabela oficial) [F3].
7. Impostos: AdMob como **pessoa física**; dinheiro vindo do exterior paga carnê-leão mensal (seção 5).
8. Riscos principais: iPhone (a Apple restringe anúncio de terceiros em app voltado a crianças), modo online com crianças (ECA Digital art. 21) e, no futuro, cartão de patrocinador dentro do app. O CEO os aceitou; as travas estão na seção 0.
9. Etapas na seção 6; o que falta você decidir na seção 7.
10. Regra de ouro: **nunca prometer ao patrocinador número que o jogo não mediu**.

---

## 2. Modelos de receita, comparados para ESTE jogo

### 2.0 Regras para crianças que valem para tudo (resumo)

- **Google Play (Famílias):** anúncio para criança ou idade desconhecida só de SDK autocertificado para Famílias, sem anúncio por interesse nem remarketing; anúncio que atrapalha o jogo, inclusive "premiado", precisa poder ser fechado após 5 s; nada de intersticial ao abrir o app [F5]. AdMob está na lista (já descrito em `docs/ANUNCIOS.md`, seção 6).
- **App Store:** categoria "Crianças" não pode ter anúncio de terceiros; apps "principalmente para crianças" também não devem (diretrizes 1.3 e 5.1.4) — por isso a decisão já tomada: jogo "para toda a família", 4+, fora de Kids (`docs/ANUNCIOS.md`, seção 6). ⚠️ Se um anúncio de patrocinador local conta como "de terceiros" para a Apple, não sabemos; por isso nenhum patrocinador entra no app sem perguntar antes ao suporte da Apple.
- **LGPD, art. 14:** dado de criança só "em seu melhor interesse"; consentimento específico de um dos pais; não condicionar o jogo a dar mais dados que o estritamente necessário [F12]. Hoje o jogo não coleta nada seu; o SDK do Google coleta o que está na seção 6 de `ANUNCIOS.md`.
- **ECA Digital (Lei 15.211/2025), em vigor desde 17/03/2026** [F11]: proíbe perfilar criança para publicidade (art. 22 e 26), proíbe caixas de recompensa (art. 20), exige que jogos com interação entre usuários limitem essas funções por padrão e assegurem consentimento dos pais (art. 21); multa até 10% do faturamento do grupo no Brasil, limitada a R$ 50 milhões por infração (art. 35). Nossos anúncios são sem personalização — bom — mas o **modo online** (sala de até 8 amigos) é tratado no art. 21 (⚠️ não analisei o texto completo; risco aceito, seção 0).
- **COPPA (EUA, menores de 13):** regra revisada, prazo geral de adequação terminou em 22/04/2026 [F13]. Só importa se publicarmos nas lojas dos EUA. **Se os países forem abertos, passa a importar:** antes de mostrar propaganda nos EUA, rever esta regra.
- **Publicidade infantil no Brasil:** CDC art. 37 §2º (abusiva a publicidade que se aproveita da falta de julgamento da criança) e Resolução 163/2014 do Conanda (seção 4) [F9][F10].

### 2.1 Anúncio depois de cada fase (Google AdMob nos apps)

> O AdSense no site, citado abaixo, **não será usado**: site sempre sem propaganda (CEO, 27/12/2026).

- **Como é:** intervalo comercial entre corridas. Já programado e desligado.
- **Prós:** nenhum trabalho comercial; paga sozinho; quanto mais gente joga, mais rende.
- **Contras:** com tratamento de criança e sem personalização, o valor por exibição cai e o preenchimento também (só entra anúncio "família"). Um profissional de jogos infantis relata eCPM 2 a 3 vezes menor que em jogo comum (relato isolado, não pesquisa) [F21]. AdSense H5 é **por solicitação** e a aprovação não é garantida [F24].
- **Referência de preço (eCPM = quanto o Google paga por 1.000 exibições):** média global de intersticial US$ 2,50–5,00 e, em países ricos, US$ 5–8 (Playwire, 17/09/2025; fonte comercial, "direcional") [F6]. Brasil: um resumo de busca cita ~US$ 2 no início de 2024 (⚠️ não verificado, fonte secundária). **Para o Race Cities uso as hipóteses US$ 0,30 / 1,00 / 2,00** (pessimista / central / otimista), ⚠️ todas não verificadas — **o número real só sai do painel do AdMob depois de 2 a 4 semanas de uso real**.
- **Quanto rende (conta):** receita/mês = jogadores ativos por dia (DAU) × 30 × anúncios pagos por dia × eCPM ÷ 1.000.
  Premissas: **2 anúncios exibidos por jogador/dia**, **60% de preenchimento** (⚠️ ambos suposição) → 1,2 pagos/dia; dólar a R$ 5,50 (fechamento de 09/11/2026) [F19].

| Jogadores ativos/dia | Pessimista (US$ 0,30) | Central (US$ 1,00) | Otimista (US$ 2,00) |
|---|---|---|---|
| 100 | R$ 6 | R$ 20 | R$ 40 |
| 1.000 | R$ 59 | R$ 198 | R$ 396 |
| 10.000 | R$ 594 | R$ 1.980 | R$ 3.960 |

  Antes de impostos. O AdMob só paga ao chegar a **US$ 100** acumulados (tabela em dólar) [F17]: com 1.000 jogadores/dia no cenário central (≈ US$ 36/mês) isso leva uns 3 meses. Dados de pagamento no Brasil: seção 5.
- **Nota:** a premissa de 2 anúncios/dia é **conservadora de propósito**. Uma corrida dura cerca de 2 min (110 a 130 s no QA, `docs/QA-cidades-linha-de-base.md`), então com a regra atual (um a cada 2 corridas) quem joga 4 corridas seguidas já vê 2 anúncios (seção 3).

### 2.2 Anúncio premiado ("assista e ganhe")

- **Prós:** costuma pagar bem mais por exibição (média global US$ 8–18 de eCPM, Playwire [F6]) e o jogador escolhe ver.
- **Contras:** para criança, o Google exige poder fechar em 5 s; ⚠️ **não verifiquei** se todo vídeo premiado servido com tratamento de criança respeita isso. Hoje **o jogo não tem botão de recompensa**. Fica fácil de ser lido como "assista para ganhar" dirigido a criança (ECA Digital art. 6º, V, veda prática publicitária "predatória, injusta ou enganosa" [F11]).
- **Plano:** **não usar.** O jogo não tem o botão. A chave `rewardedEnabled` está `false` em `js/ads-config.js` (CEO, 27/12/2026). Só reavaliar depois de confirmar com o suporte do AdMob.

### 2.3 "Remover anúncios" (compra única)

- **Prós:** quem paga é o responsável (adulto), uma vez; combina com a promessa "jogo seguro para família"; o jogo já respeita a marca `marileo_noads` (nenhum anúncio aparece).
- **Contras:** **ainda não existe** a compra de verdade (falta ligar Google Play Billing e StoreKit); a política de privacidade precisa citar pagamentos (dúvida 9 da checklist); ⚠️ não achei benchmark confiável de quantos jogadores compram (só achei taxa geral de compra em apps, ~3% do total, de agregador fraco [F20b]); loja cobra: Google Play 15% no Brasil até US$ 1 mi/ano [F1]; Apple 10% no Small Business Program no Brasil + 5% de processamento (⚠️ confira) [F3].
- **Conta de exemplo (hipótese):** preço R$ 9,90; 0,5%–2% dos jogadores do mês compram; loja fica com 15%. Para cada **1.000 jogadores/mês** → 5 a 20 compras → **R$ 42 a R$ 168, uma única vez** por grupo de 1.000 (R$ 9,90 × 0,85 = R$ 8,40 por compra).
- **Decisão do CEO:** compras ficam para depois. Vale como complemento após o lançamento; exige trabalho de programação e compra via loja com controle dos pais.

### 2.4 Jogo pago

- **Prós:** sem anúncio nenhum; mensagem forte para pais.
- **Contras:** quase ninguém baixa jogo pago de estúdio novo; mata o crescimento orgânico; no site e nos portais não se aplica; as lojas ficam com 15%–30%.
- **Recomendação:** **não agora.** Reavaliar só com marca conhecida (ex.: pacote "Race Cities Deluxe" com tudo liberado).

### 2.5 Cosméticos e personagens (preço fixo)

- **Prós:** boa receita por pagante em jogos de família; combina com bichinhos Leo, Mari etc.
- **Contras:** custo de arte e programação; precisa de **portão dos pais** na compra (ECA Digital art. 18: pais gerenciam e restringem compras) [F11]; **proibido sorteio/caixa-surpresa** (art. 20) [F11]; seguir a regra "não condicionar a participação a mais dados do que o necessário" (LGPD art. 14 §4º) [F12].
- **Recomendação:** adiado, como toda compra; seria o passo depois de "remover anúncios"; só vender itens com **preço fixo e visível**.

### 2.6 Patrocínio local (cartão de patrocinador próprio)

- **Prós:** valor por exibição pode ser maior; relacionamento local; já existe a ferramenta; funciona sem internet.
- **Contras:** trabalho manual; audiência pequena e **sem segmentação por local** (o jogo não coleta localização); risco legal em publicidade infantil (seção 4); hoje **falta medição central** (seção 3); no app talvez conflite com regras das lojas (⚠️ não verificado).
- **Plano:** esperar ter jogadores. O site é sem propaganda, então o cartão só poderia sair no **app**, depois de resposta do suporte da loja, com poucos parceiros e anúncio dirigido a adultos.

### 2.7 Portais (CrazyGames, Poki) com divisão de receita

| | Poki | CrazyGames |
|---|---|---|
| Divisão | Jogador que chega por fora (busca, redes sociais, sua comunidade) = **100% seu**; jogador que chega pelo Poki = **50/50** [F7] | ⚠️ **não publicada** na documentação; só vi o número 60% (anúncio) / 70% (compras) nos termos de uma competição de 2026, em guia de terceiros [F8] |
| Exclusividade | Pede **exclusividade na web aberta** (não publicar o mesmo jogo em outros portais); lojas e consoles livres [F7] | ⚠️ não verificado |
| Anúncio | Só o SDK deles (já tem adaptador no jogo) | Só o SDK deles; **máx. 1 anúncio de intervalo a cada 3 min** [F8] |
| Pagamento | ⚠️ não verificado | Mínimo **€ 100**; mensal ou ao atingir € 100; prazo **NET 60** [F8] |

- **Prós:** entrega **público** (a parte mais difícil) sem gastar com marketing; já há adaptador no `js/ads.js`.
- **Contras:** nesses portais **não pode misturar** patrocinador próprio; a aprovação é seletiva ("cada jogo é escolhido a dedo" no Poki [F7]); ⚠️ não verifiquei como tratam jogo para criança nem o nosso **modo online** (PeerJS) lá dentro; a exclusividade do Poki pode atrapalhar o site próprio — **perguntar antes de assinar**.
- **Recomendação:** submeter ao CrazyGames **ou** ao Poki, **um de cada vez**, como teste de audiência. Não é renda garantida.

---

## 3. Comerciais depois de cada fase

### 3.1 Como funciona hoje (já pronto, desligado)
Acabou a corrida → o jogador toca em "Próxima" ou "Correr de novo" → aparece o intervalo → o jogo segue. Nunca durante a corrida, nunca em sala online, nunca depois da 1ª corrida, um a cada 2 corridas (2ª, 4ª, 6ª...), mínimo de 90 s entre anúncios, máximo de 8 por sessão. Se falhar, o jogo segue. Detalhes em `docs/ANUNCIOS.md`.

### 3.2 Frequência ideal sem irritar
- **Referência da tarefa:** 1 a cada 2–3 corridas e mínimo de 90 s. **Não consegui encontrar estudo confiável** que prove "a cada 2–3 fases"; os guias de mercado dizem que depende do jogo e mandam **testar** [F20]. Apontam como mais importante **não mostrar nos primeiros 30 s** e começar do 3º ao 8º nível [F20]. O CrazyGames limita a 1 por 3 min [F8], mas isso é regra deles, não ideal para retenção.
- **Regra no código (conferida em 26/12/2026):** `everyNRaces: 2` em `js/ads-config.js`. O anúncio só pode sair depois da 2ª, 4ª, 6ª corrida, com 90 s mínimos e teto de 8 por sessão. Como uma corrida dura ~2 min, dá cerca de 1 anúncio a cada 4 min de jogo. Ajustar só depois de medir.
- **Não mostrar** para jogador que "removeu anúncios"; **não mostrar** logo depois de derrota seguida (ideia a testar).

### 3.3 Tipos de anúncio
| Tipo | Quando | Situação |
|---|---|---|
| Intervalo (intersticial) | entre corridas | pronto |
| Premiado | botão opcional do jogador | desligado (2.2) |
| Banner | — | não usar (atrapalha o jogo, rende pouco) |
| Cartão de patrocinador (house) | entre corridas | pronto; hoje só aparece se o Google **não** mostrar nada (`['native','house']`) |

### 3.4 Como medir
- **eCPM** (receita por 1.000 exibições): painel do AdMob/AdSense.
- **Preenchimento** (fill rate): % de pedidos que viram anúncio — painel do Google; no jogo, `nofill.*` em `__marileoAds.stats()`.
- **Retenção:** D1 (voltou no dia seguinte) e D7. Painel das lojas/analytics do site. ⚠️ não verifiquei benchmarks de jogos infantis; compare **antes e depois** de ligar os anúncios.
- **Anúncios por jogador/dia**: `stats()` nos aparelhos de teste.
- **Regra:** olhe receita e retenção **juntas**; mais receita com menos gente voltando é prejuízo.

### 3.5 O que já está pronto e o que falta
**Pronto:** intervalo após corrida; regras de frequência, inclusive "um a cada 2 corridas"; cartão próprio com portão dos pais; AdMob nos dois apps (IDs de teste); AdSense H5 (guardado, não usado); adaptadores dos portais; estatística local; chave geral de liga/desliga.
**Falta:**
1. Conta AdMob real (pessoa física) e IDs do iOS; `app-ads.txt`; política de privacidade nova, sem os trechos `[CONFIRMAR]` (`docs/privacidade-checklist.md`, da seção de privacidade).
2. Teste real em aparelho com anúncios de teste (⚠️ não tenho registro de que foi feito) e conferência do formulário da App Store.
3. **Só para patrocinador, no futuro:** contagem central e anônima (hoje `stats()` guarda os números **no aparelho de cada jogador**; ver 4.10) e regra de prioridade (hoje o patrocinador só entra se o Google falhar).
4. Compras ("remover anúncios"): adiado.
5. No app do iPhone, tirar o pré-carregamento do anúncio premiado antes de ligar: `ios/MarileoKart/GameAds.swift` (`preload`) pede um premiado ao Google mesmo sem o jogo usar, e com o ID real vazio pede o de teste.

### 3.6 Propaganda só no Brasil: como fica (código conferido em 27/12/2026)
- **Hoje não há regra de país.** A chave `enabled` liga a propaganda para o jogo inteiro.
- **Loja só no Brasil (situação atual):** a propaganda do app já sairia só para quem baixou na loja do Brasil, sem mexer no código.
- **Loja aberta em outros países:** precisa da trava: ler o país da App Store do aparelho (`Storefront.countryCode`, código "BRA") [F28] e só então ligar o SDK do Google. A trava também precisa segurar o cartão próprio, que aparece quando o Google não mostra nada. Parece viável; ⚠️ **não foi feita nem testada**.
- **Site:** sempre sem propaganda (CEO, 27/12/2026), porque lá não há como saber o país com segurança. `providers.web` está `[]` em `js/ads-config.js`: mesmo com `enabled: true`, o site não mostra nada.

---

## 4. Parcerias com comércio local e marcas (passo a passo)

> **Guardado para depois.** Pela decisão do CEO, nada desta seção começa antes de o jogo ter jogadores. Sem advogado, as regras da 4.5 e a lista da 4.6 valem como trava: na dúvida, recusar.

### 4.1 Antes de sair vendendo
1. Regras da 4.5 e lista da 4.6 aceitas pelo patrocinador, por escrito. Cartão só no **app** (o site é sem propaganda) e só depois de resposta do suporte da loja.
2. Jogo publicado e com **números reais** de 2–4 semanas (jogadores ativos, anúncios por jogador).
3. Combinar antes como fica o recibo: comércio costuma pedir nota fiscal, e o CEO recebe como pessoa física (⚠️ não verifiquei como emitir em Osasco; perguntar à prefeitura).
4. Cartão de patrocinador testado em celular deitado (`ads-test.html`).

### 4.2 Quem procurar (Osasco e região)
**Prioridade (falam com adultos/pais, risco menor):** clínicas (odontologia, pediatria), escolas de idiomas e reforço (**anúncio externo; nunca dentro de escola**), papelarias e livrarias, ótica, pet shop, supermercado/hortifruti, academias, serviços de lazer familiar (boliche, parque), imobiliárias e concessionárias, shopping (central de eventos), lojas de bairro.
**Cuidado extra (alimento, doce, brinquedo, fast-food):** são os mais questionados quando o público inclui crianças. Se aceitar, o texto precisa falar **com o adulto** (ver 4.5) e o CEO aprova o texto. Na dúvida, recusar. Padaria, por exemplo, só com texto para o adulto ("café da manhã da família"), **sem** brinde ou desconto para a criança.
Ordem prática: comércios que você já conhece → vizinhos do seu bairro → associação comercial de Osasco (⚠️ não pesquisei contato) → redes e shoppings (processo mais lento).

### 4.3 Mídia kit de 1 página (modelo para copiar)
> **RACE CITIES — Marileo Studios (Osasco, SP)**
> **O que é:** jogo de corrida de kart, grátis, para jogar no celular e no navegador, com pistas inspiradas em cidades do mundo. Para a família toda.
> **Quem joga (preencher só com números medidos, mês de [MÊS/ANO]):** [___] jogadores ativos por dia · [___] partidas por jogador/dia · [___] exibições de patrocinadores por mês.
> **Seu anúncio:** cartão em tela cheia entre as corridas, com selo "Patrocinado", seu nome, uma frase e uma foto/logo. Dura 5 segundos até aparecer "Continuar". O link do seu site fica atrás de um portão para adultos.
> **Segurança:** sem coleta de dados pessoais; sem rastreamento; nenhum anúncio durante a corrida; texto para adultos e aprovado por nós.
> **Pacotes:** (tabela da seção 4.4)
> **Relatório:** todo mês, por WhatsApp/e-mail, com exibições estimadas e cliques de adultos.
> **Como fechar:** [WhatsApp] [e-mail] · contrato simples e [nota fiscal/recibo].
Obs.: **não escreva número que você não mediu.** Se ainda não há, diga "piloto de 30 dias, sem custo, para medirmos juntos".

### 4.4 Tabela de preços sugerida (ponto de partida — a testar)
**Raciocínio:** preço = exibições × CPM (preço por 1.000 exibições) com mínimo mensal.
- **CPM de referência:** Meta Ads (Facebook/Instagram) no Brasil em 2026, de R$ 8 a R$ 45, com feed ~R$ 15–35 e stories/reels ~R$ 8–20 (blogs de agências, estimativas, ⚠️ não são pesquisa oficial) [F18]. Nosso cartão é tela cheia com 5 s de atenção, **mas** sem segmentação por região e com audiência pequena → **não cobrar acima dessa faixa**; começar em **R$ 20–30**.
- **Mínimo mensal** de R$ 150 cobre o trabalho de arte, configuração e relatório.

| Pacote | Exibições estimadas/mês | Preço | CPM implícito |
|---|---|---|---|
| Piloto | até 5.000 | R$ 0 (30 dias, em troca de depoimento e relatório) | — |
| Local | até 5.000 | R$ 150 | R$ 30 |
| Família | até 15.000 | R$ 350 | ≈ R$ 23 |
| Destaque | até 40.000 + exclusividade da categoria | R$ 800 | R$ 20 |

**Garantia honesta:** "até X exibições estimadas; se ficar abaixo de 70% do combinado, prorrogamos sem custo."

**Como calcular com os números do jogo (`__marileoAds.stats()`):**
1. Em celulares de teste/beta, rode `__marileoAds.stats()` e anote **intervalos mostrados por jogador por dia (B)** — chaves `interstitial.race_end.house` e outras.
2. **Jogadores ativos por dia (JA):** vem do console da loja, do AdMob ou do site.
3. **Parcela do patrocinador (S):** a % dos intervalos que a regra de prioridade entrega ao patrocinador (depende do ajuste do item 4 da seção 3.5). Se há 3 campanhas ativas de pesos iguais, divide-se por 3.
4. **Exibições/mês ≈ JA × B × S × 30.**
5. **Preço = (Exibições ÷ 1.000) × CPM,** nunca menos que o mínimo.
*Exemplo (números inventados só para mostrar a conta, não medidos):* JA 500, B 2, S 40% → 500×2×0,4×30 = 12.000 exibições; a R$ 25 → R$ 300/mês.
Cliques: `campaign.<id>.click` (só adultos que passaram pelo portão); **ao vender, trate clique como bônus, não como promessa**.

### 4.5 Cuidados com publicidade para crianças (o mais importante)
- **CDC art. 37 §2º:** é abusiva a publicidade que se aproveita da deficiência de julgamento e experiência da criança [F10]. O STJ aplicou isso em condenação conhecida (REsp 1.613.561/SP; fonte secundária, ⚠️ leia o acórdão) [F10].
- **Resolução 163/2014 do Conanda** (texto no site LegisWeb, sem registro de alteração posterior na página consultada) [F9]: considera abusiva a publicidade **dirigida à criança** "com a intenção de persuadi-la" ao consumo; os incisos listam sinais: linguagem infantil, efeitos especiais, trilha infantil, criança no anúncio, celebridade com apelo infantil, personagens e desenhos, bonecos, promoção com prêmios/brindes ou apelo infantil, competições ou jogos com apelo infantil; vale em qualquer meio e lugar; **dentro de creches e escolas** (infantil e fundamental) é abusiva (inclusive uniformes e material). O art. 3º traz princípios para o adolescente. ⚠️ A força jurídica da Resolução é discutida na doutrina (há quem diga que só vincula a administração pública); **não use isso como argumento para ignorar**: na prática, o jogo para crianças vira alvo fácil.
- **CONAR (autorregulamentação):** criança = até 12 anos; princípio geral de que anúncio não tenha crianças como público-alvo em categorias sensíveis (⚠️ texto exato do art. 37 do código **não** foi obtido: o site do CONAR bloqueou a leitura automática). Há anexos próprios para **bebidas alcoólicas** e **apostas (Anexo X)** [F14].
- **ECA Digital:** proíbe perfilar criança para publicidade (art. 22, 26) e prática publicitária "predatória, injusta ou enganosa" (art. 6º, V) [F11]. Anúncios sem personalização e texto verdadeiro ajudam.
- **Regras práticas para todo patrocinador (colocar no contrato):**
  1. Texto **para o adulto**, não para a criança ("para a família", "pais").
  2. **Sem** personagem de desenho, mascote infantil, linguagem infantil, trilha, efeitos de brinquedo.
  3. **Sem** brinde, prêmio, sorteio, desconto ou promoção direcionados à criança; **sem** competição.
  4. **Sem** comando direto à criança ("compre", "peça").
  5. **Nada** de escola/creche (anúncio dentro) e nada de coleta de dados pelo patrocinador.
  6. Nós aprovamos a arte antes e podemos tirar a qualquer momento.
- **Sem resposta ainda:** o cartão do patrocinador dentro do app Android/iPhone fere a política Famílias (que exige SDK certificado para anúncio a criança) ou a diretriz 5.1.4 da Apple? ⚠️ **Não verifiquei**. Até ter resposta, nenhum patrocinador: o site também é sem propaganda.

### 4.6 O que NÃO aceitar (lista fechada)
- Bebida alcoólica, cigarro, vape, qualquer produto de uso proibido a menor.
- **Apostas e "bets"**, jogos de azar, loteria, rifas, cassino, "cassino social" (o CONAR tem anexo específico e proíbe criança como público ou participante nas apostas [F14]).
- Política partidária, religião proselitista, conteúdo adulto/sensual, armas.
- Empréstimo/crédito consignado, "dinheiro fácil", investimento/criptomoeda.
- Produto de saúde com promessa de cura, suplemento, emagrecimento.
- Alimento ultraprocessado/doce/brinquedo **dirigido à criança** (com texto para adulto, só se o CEO aprovar).
- Concorrente direto de jogo infantil que peça dados de criança; qualquer anunciante que queira coletar dado pessoal pelo jogo.
- Qualquer coisa que o Google Play/Apple/AdMob proíba para anúncios a menores.
- Anúncio que **imita** o jogo (botão falso de "Continuar", "Fechar").

### 4.7 Script de abordagem por WhatsApp (3 mensagens curtas)
*Envie para o número comercial que a loja já divulga; uma pessoa de cada vez; respeite se disserem "não". Nome entre colchetes.*

**Mensagem 1 (apresentação):**
> Oi, [Nome]! Aqui é o Marcos, da Marileo Studios, aqui de Osasco. Fiz um jogo de corrida de kart para a família, o Race Cities, e estou abrindo vagas de patrocinadores locais, com preço bem acessível. Posso te mandar uma página de 1 minuto explicando?

**Mensagem 2 (2 dias depois, se não responder; com o mídia kit anexo):**
> Oi, [Nome], tudo bem? Segue a página do patrocínio no Race Cities (a [Loja] aparece em tela cheia para quem joga, com texto para os pais). Começamos com um mês de teste sem custo, para você ver os números. Quer que eu passe aí na [Loja] [dia]?

**Mensagem 3 (5 dias depois; última):**
> Oi, [Nome]! Última mensagem para não incomodar: mantenho a vaga do mês de teste até [data]. Se fizer sentido, é só me chamar aqui. Obrigado e sucesso com a [Loja]!

### 4.8 Modelo de proposta (e-mail ou PDF)
> **Proposta de patrocínio — Race Cities**
> Para: [Empresa] · De: Marileo Studios · Data: [__/__/____]
> **O que oferecemos:** cartão de patrocinador no jogo Race Cities, em tela cheia entre as corridas, com selo "Patrocinado".
> **Período:** [início] a [fim]. **Pacote:** [Local/Família/Destaque]. **Exibições estimadas:** até [___]. **Valor:** R$ [___] por mês, via [Pix/boleto], com [nota fiscal/recibo].
> **Materiais que precisamos de vocês:** nome, frase de até 90 caracteres para os pais, logo ou foto (JPG/PNG, proporção 3:2, até ~150 KB), site (opcional). Nós aprovamos a arte.
> **Relatório:** mensal, com exibições estimadas e cliques de adultos.
> **Condições:** texto dirigido ao adulto, sem apelo infantil (seção 4.5); sem garantia de vendas.
> Aceite: ____ (nome, data).

### 4.9 Modelo de contrato simples (**nenhum advogado revisou; use por sua conta**)
> **CONTRATO DE PATROCÍNIO PUBLICITÁRIO — [rascunho]**
> **1. Partes:** [nome completo/CPF/endereço], do estúdio Marileo Studios ("ESTÚDIO") e [Patrocinador] [razão social/CNPJ/endereço] ("PATROCINADOR").
> **2. Objeto:** exibição de cartão de patrocinador no aplicativo Race Cities, de [data] a [data].
> **3. Preço e pagamento:** R$ [___] [mensais/único], até o dia [__], por [Pix/boleto]; o ESTÚDIO entrega [nota fiscal/recibo].
> **4. Entrega:** exibições **estimadas** de até [___] no período; não há garantia de vendas, cliques ou público; se a entrega ficar abaixo de 70% do estimado, o período é prorrogado sem custo.
> **5. Material:** o PATROCINADOR fornece o material e responde pela veracidade e por direitos de uso. O ESTÚDIO aprova a arte e pode recusar ou retirar a qualquer momento por motivo legal, de política de loja ou de segurança para crianças.
> **6. Conteúdo:** o anúncio deve ser dirigido a adultos e **não** conter apelo infantil, brinde ou promoção para crianças, comando direto à criança, nem categoria vedada (Anexo A).
> **7. Dados:** o ESTÚDIO não repassa dados pessoais ao PATROCINADOR; só relatórios agregados.
> **8. Prazo e rescisão:** qualquer parte pode rescindir com [__] dias de aviso; devolução proporcional do valor do período não prestado.
> **9. Foro:** Osasco/SP.
> Local, data, assinaturas e duas testemunhas. **Anexo A:** lista "O que NÃO aceitar" (4.6).
> ⚠️ *Modelo informativo, escrito sem revisão profissional.*

### 4.10 Relatório mensal para o patrocinador
Uma página: período; **exibições estimadas** (JA × B × S × 30, com o método em uma linha); cliques de adultos (se houver); foto de como o cartão apareceu; comparação com o combinado; próxima renovação. **Diga "estimado"** enquanto não houver contagem central.
**Contagem central, o que falta:** hoje cada aparelho conta o seu. Para somar de todos, seria preciso um contador **anônimo** (só "cartão X apareceu 1 vez", sem identificar ninguém). Isso **muda a política de privacidade e o texto das lojas**, então **fica de fora do plano**. Alternativa sem coletar nada (a escolhida): estimar por (jogadores ativos informados pelas lojas) × (média dos aparelhos de teste).

---

## 5. Dinheiro e imposto (AdMob como pessoa física)

Decisão do CEO: sem contador. Abaixo, só o que dá para fazer sozinho, com fonte oficial.

1. **Conta AdMob:** escolher **"Individual"**. O Google avisa que **o tipo de conta não pode ser mudado depois** [F25]. Virar empresa no futuro pode exigir conta nova (⚠️ não verificado).
2. **Quando paga:** só ao acumular **US$ 100** [F17]; exige conferência de identidade e endereço. ⚠️ Não confirmei se o AdMob pede CPF no Brasil.
3. **Imposto é responsabilidade de quem recebe**, segundo o próprio Google [F26].
4. **Carnê-leão:** quem mora no Brasil e recebe do exterior como pessoa física paga imposto **todo mês** pelo carnê-leão. O serviço oficial gera a guia (DARF) e guarda os registros para a declaração anual [F27]. ⚠️ Prazo, faixa de isenção e alíquota não aparecem nessa página: conferir na Receita no mês do primeiro pagamento.
5. **Na prática:** no mês em que cair dinheiro do AdMob, entrar em gov.br › "Apurar carnê-leão", lançar o valor e guardar o comprovante do Google.
6. **Compras pela Apple (adiadas):** a página de impostos da Apple pede CNPJ para quem está no Brasil (anotação do projeto de 25/12/2026; ⚠️ não reconferi). Perguntar ao suporte da Apple antes de ligar.
7. **Contas de loja:** o CEO já tem Apple Developer e Google Play. Não pagar de novo.

---

## 6. Etapas (iPhone primeiro, sem advogado)
Sem datas fixas: cada etapa começa quando a anterior termina. Quem faz: **CEO** (decide/assina), **Diretor/engenheiro** (código), **Monetização** (textos/contas).

| Etapa | O que fazer | Quem |
|---|---|---|
| 1 | Versão **sem propaganda** aprovada na App Store. ⚠️ Não conferi a situação atual da revisão | CEO + Diretor |
| 2 | Criar a conta AdMob (Individual), cadastrar o app iOS e o bloco de intervalo; classificação G e bloqueio de categorias (passo a passo em `ANUNCIOS.md`, seção 8) | CEO |
| 3 | Colar os IDs do iOS; trava por país pronta e testada, se a loja já estiver em outros países; testar no iPhone com `test: true` | Diretor + CEO |
| 4 | Fechar a política de privacidade nova (sem `[CONFIRMAR]`) e as respostas da App Store | Privacidade + Monetização |
| 5 | **OK do CEO para ligar.** No mesmo dia: política nova no ar, formulário da Apple trocado, `enabled: true` e `test: false`, versão nova enviada | CEO + Diretor |
| 6 | Medir 2 a 4 semanas: valor por mil exibições, preenchimento e quantos voltam | Monetização |
| 7 | Com números: decidir portal, patrocinador local, compras e a volta do Android | CEO |

**Métricas de sucesso (primeiros 90 dias com propaganda ligada — metas a calibrar com o CEO; ⚠️ são sugestões, sem benchmark):**
- Jogadores ativos/dia: ≥ 300 (mínimo para a conversa com patrocinador).
- Retenção D1/D7: ≥ 25% / ≥ 8%, **sem queda** depois de ligar anúncios (⚠️ não verificado como benchmark para jogos infantis).
- eCPM real e preenchimento: registrar; comparar com US$ 0,30–2,00 e 60%.
- Anúncios por jogador/dia: ≤ 3. Reclamação por anúncio: 0 em loja.
- Patrocínio: sem meta agora; só depois de ter jogadores.
- Receita acumulada ≥ custo anual da conta Apple (US$ 99). Meta honesta; não esperar mais.

---

## 7. O que o CEO já decidiu e o que falta
**Decidido:** propaganda só no Brasil; site sempre sem propaganda; sem advogado; sem contador; pessoa física; só propaganda no começo; iPhone primeiro; Android adiado; patrocinador só com jogadores; propaganda real só numa atualização, depois de a versão sem propaganda ser aprovada; quer o jogo grátis no mundo todo (27/12/2026; ainda só no Brasil, abrir os países está com o Diretor).

**Falta decidir:**
1. **Portal:** CrazyGames, Poki (pede exclusividade na web aberta) ou nenhum por enquanto? Recomendado: decidir na etapa 7.

---

## Fontes (consultadas em 13/11/2026; F25 a F27 em 26/12/2026)
- **F1** Google Play, tabela de taxas — support.google.com/googleplay/android-developer/answer/112622 (15% no 1º US$ 1 mi/ano e 30% acima para mercados ainda não atualizados; nova tabela com 20% + 5% de faturamento já em vigor em EEA, UK e US desde 30/06/2026). A página não nomeia o Brasil.
- **F2** Android Developers Blog, 04/03/2026, "A new era for choice and openness" — cronograma: resto do mundo até 30/09/2027.
- **F3** Apple Brasil, 18/06/2026 — apple.com/br/newsroom/2026/06/apple-announces-changes-to-ios-in-brazil/ (⚠️ a página cita iOS 26.2; outras reportagens citam 26.5).
- **F4** (não usada no texto) Small Business Program global: 15% — resultados de busca; no Brasil vale a tabela da F3.
- **F5** Google Play, Política para Famílias — support.google.com/googleplay/android-developer/answer/9893335 (sem data de atualização exibida).
- **F6** Playwire, "AdMob eCPM Benchmarks", 17/09/2025 — playwire.com/blog/admob-ecpm-benchmarks-what-publishers-should-expect (não cita Brasil nem América Latina).
- **F7** Poki for Developers — developers.poki.com/guide/working-with-poki.
- **F8** CrazyGames Docs — docs.crazygames.com/payouts/ e /requirements/ads/ (divisão não publicada; 60/70% só em guia de terceiros do app.cinevva.com, ⚠️).
- **F9** Resolução Conanda 163/2014 — legisweb.com.br/legislacao/?id=268725 (também mpba.mp.br, santos.sp.gov.br).
- **F10** CDC art. 37 §2º — resumo em conjur.com.br e nota técnica MPF (midia.mpf.mp.br/pfdc); REsp 1.613.561/SP (jus.com.br). Fontes secundárias.
- **F11** Lei 15.211/2025 (ECA Digital) — planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15211.htm; vigência 17/03/2026 (Machado Meyer e outros).
- **F12** LGPD art. 14 — planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm.
- **F13** COPPA revisada — federalregister.gov (22/04/2025); prazo geral 22/04/2026 (Davis Polk e outros).
- **F14** CONAR — Anexo X (apostas) e anexos de bebidas: resultados de busca (mattosfilho.com.br e outros). ⚠️ Data da atualização do Anexo X sem ano nas fontes.
- **F15** (não usada mais no texto) Limite MEI — omie.com.br/blog; simplifique.contmatic.com.br (blogs, 2026).
- **F16** (não usada mais no texto) CNAEs de jogos — amdjus.com.br/games-ganham-cnaes-proprios..., 16/10/2026 (blog).
- **F17** AdMob, limites de pagamento — support.google.com/admob/answer/2772208 (USD).
- **F18** CPM Meta Ads Brasil 2026 — viniensina.com.br e trafius.com.br (blogs de agência).
- **F19** Dólar a R$ 5,51 em 09/11/2026 — brasil61.com.
- **F20** Frequência de anúncio — revenueflex.com, unity.com (blog), airflux.ai, docs.crazygames.com/resources/midgame-ads-pacing/ (guias comerciais). **F20b** conversão de pagantes — gitnux.org (⚠️ fonte fraca).
- **F21** Relato sobre eCPM 2–3× menor em jogo infantil — post no LinkedIn (profissional de jogos); **não é pesquisa**.
- **F22** (não usada mais no texto) MEI/ME recebendo do exterior — contabilizei.com.br, wise.com/br/blog (blogs; ⚠️ não oficiais).
- **F24** AdSense H5 Games Ads (beta por solicitação) — developers.google.com/ad-placement/docs/beta.
- **F25** AdMob, dados de pagamento e tipo de conta — support.google.com/admob/answer/12835021.
- **F26** AdMob, impostos sobre os ganhos — support.google.com/admob/answer/2772620.
- **F27** Governo Federal, "Apurar carnê-leão" — gov.br/pt-br/servicos/apurar-carne-leao.
- **F28** Apple, `Storefront.countryCode` — developer.apple.com/documentation/storekit/storefront/countrycode (27/12/2026; resumo de busca).

Documentos internos: `docs/ANUNCIOS.md`, `docs/privacidade-checklist.md`, `docs/BRIEFING-DIRETOR.md`, `docs/QA-cidades-linha-de-base.md`, `js/ads-config.js`.
