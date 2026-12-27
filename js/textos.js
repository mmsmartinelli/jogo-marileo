// Textos do Race Cities em português e inglês: TODA frase que o jogador vê mora aqui.
//
// • Cada linha: "chave": ["português", "inglês"]. {n}, {name}... são trocados na hora por t().
// • Idioma: o que o jogador escolheu na tela inicial; senão, o do aparelho
//   (português fica em português; qualquer outro abre em inglês).
// • A chave é só do código. O que é salvo no aparelho ou enviado online usa códigos (id da cidade,
//   do item, da pintura...), NUNCA um texto daqui: assim PT e EN jogam juntos e o progresso é o mesmo.
// • Os textos fixos do index.html têm data-i18n="chave". Em português a página fica como está escrita
//   lá; em inglês este arquivo troca. Mudou uma frase no index.html? Mude aqui também.
// • O bloco entre TEXTOS-INICIO e TEXTOS-FIM é JSON puro (aspas duplas): os testes leem esse bloco.

const TEXTS = {
  // TEXTOS-INICIO
  // ---------- index.html ----------
  "h.desc": ["Race Cities: corrida maluca de karts pelas cidades do mundo, da Marileo Studios.", "Race Cities: wacky kart racing through the cities of the world, by Marileo Studios."],
  "h.coverAlt": ["Leo e Mari nos karts do Race Cities", "Leo and Mari in their Race Cities karts"],
  "h.loading": ["Preparando as cidades...", "Getting the cities ready..."],
  "h.tagline": ["Corrida maluca pelas cidades do mundo!", "Wacky races around the world!"],
  "mode.gp": ["🏆 Grande Prêmio", "🏆 Grand Prix"],
  "mode.race": ["🏁 Corrida Rápida", "🏁 Quick Race"],
  "mode.tt": ["⏱️ Contra o Relógio", "⏱️ Time Trial"],
  "h.online": ["🌐 Online com Amigos", "🌐 Online with Friends"],
  "h.howtoBtn": ["❓ Como Jogar", "❓ How to Play"],
  "h.apk": ["📱 Baixar o app para Android", "📱 Get the Android app"],
  "h.titleHint": ["Até 4 jogadores na mesma tela • Teclado ou controles (gamepad) • <kbd>M</kbd> liga/desliga o som", "Up to 4 players on one screen • Keyboard or gamepads • <kbd>M</kbd> turns sound on/off"],
  "h.langAria": ["Idioma", "Language"],
  "h.setupTitle": ["Corrida Rápida", "Quick Race"],
  "h.tabPlayers": ["1 · Pilotos", "1 · Racers"],
  "h.tabTrack": ["2 · Pista", "2 · Track"],
  "h.players": ["Jogadores", "Players"],
  "h.playersHint": ["Cada jogador troca de personagem com os <b>próprios controles</b> (esquerda/direita) ou nas setas.", "Each player picks a racer with <b>their own controls</b> (left/right) or with the arrows."],
  "h.prevCup": ["Copa anterior", "Previous cup"],
  "h.nextCup": ["Próxima copa", "Next cup"],
  "cup.n": ["Copa {n}", "Cup {n}"],
  "h.laps": ["Voltas", "Laps"],
  "h.difficulty": ["Dificuldade", "Difficulty"],
  "diff.0": ["Fácil", "Easy"],
  "diff.1": ["Normal", "Normal"],
  "diff.2": ["Difícil", "Hard"],
  "h.autoAccel": ["Acelerar sozinho", "Auto-accelerate"],
  "h.yes": ["Sim", "Yes"],
  "h.no": ["Não", "No"],
  "nav.back": ["⬅ Voltar", "⬅ Back"],
  "nav.racers": ["⬅ Pilotos", "⬅ Racers"],
  "nav.menu": ["⬅ Menu", "⬅ Menu"],
  "h.backAria": ["Voltar", "Back"],
  "h.pickTrack": ["Escolher pista ▶", "Pick a track ▶"],
  "h.go": ["CORRER! 🏁", "RACE! 🏁"],
  "h.tabRoom": ["👥 Sala", "👥 Room"],
  "h.tabRoomTrack": ["🗺️ Pista", "🗺️ Track"],
  "h.prevChar": ["Personagem anterior", "Previous racer"],
  "h.nextChar": ["Próximo personagem", "Next racer"],
  "h.yourName": ["Seu nome", "Your name"],
  "h.createTitle": ["Criar uma sala", "Create a room"],
  "h.createText": ["Você escolhe a cidade e manda o código para os amigos.", "You pick the city and send the code to your friends."],
  "h.createBtn": ["✨ Criar sala", "✨ Create room"],
  "h.joinTitle": ["Entrar numa sala", "Join a room"],
  "h.joinText": ["Digite o código de 4 letras do amigo.", "Type your friend's 4-letter code."],
  "h.codePh": ["CÓDIGO", "CODE"],
  "h.joinBtn": ["🚪 Entrar", "🚪 Join"],
  "h.onlineHint": ["Até 8 amigos, cada um no seu aparelho. Todos precisam de internet.", "Up to 8 friends, each on their own device. Everyone needs internet."],
  "h.roomCode": ["Código da sala", "Room code"],
  "h.invite": ["📨 Convidar amigos", "📨 Invite friends"],
  "h.computer": ["Computador", "Computer"],
  "h.leaveRoom": ["🚪 Sair da sala", "🚪 Leave room"],
  "h.leaveShort": ["🚪 Sair", "🚪 Leave"],
  "h.safeTitle": ["🛡️ Jogue online com segurança", "🛡️ Play online safely"],
  "h.safe1": ["Só jogue online com <b>amigos e família que você conhece</b>.", "Only play online with <b>friends and family you know</b>."],
  "h.safe2": ["<b>Não há chat</b>: ninguém escreve para você no jogo.", "<b>There is no chat</b>: nobody can write to you in the game."],
  "h.safe3": ["Use só um <b>apelido</b>. Não coloque nome completo, endereço, telefone nem escola.", "Use only a <b>nickname</b>. Don't enter your full name, address, phone or school."],
  "h.safe4": ["Se aparecer algo estranho, <b>saia da sala</b> e <b>chame um adulto</b>.", "If anything seems odd, <b>leave the room</b> and <b>tell an adult</b>."],
  "h.safeOk": ["Entendi 👍", "Got it 👍"],
  "h.paintTitle": ["🎨 Pintura do kart", "🎨 Kart paint"],
  "h.done": ["Pronto 👍", "Done 👍"],
  "h.howTitle": ["Como Jogar", "How to Play"],
  "h.howCtrl": ["🎮 Controles", "🎮 Controls"],
  "h.howItems": ["🎁 Itens", "🎁 Items"],
  "h.howTips": ["🏁 Dicas", "🏁 Tips"],
  "h.howSafe": ["🛡️ Segurança", "🛡️ Safety"],
  "h.howTouch": ["<b>📱 No celular:</b> arraste o dedo no lado esquerdo da tela para virar. Os botões do lado direito aceleram, freiam, derrapam e usam itens.", "<b>📱 On a phone:</b> drag your finger on the left side of the screen to steer. The buttons on the right accelerate, brake, drift and use items."],
  "h.howPads": ["<b>🎮 Controles:</b> os jogadores 3 e 4 usam controles (gamepads) USB ou Bluetooth. Aperte um botão do controle para ele ser reconhecido.", "<b>🎮 Gamepads:</b> players 3 and 4 use USB or Bluetooth gamepads. Press any button to connect."],
  "h.player1": ["Jogador 1", "Player 1"],
  "h.player2": ["Jogador 2", "Player 2"],
  "h.thPad": ["Controle", "Gamepad"],
  "h.kGas": ["Acelerar", "Accelerate"],
  "h.kBrake": ["Frear / Ré", "Brake / Reverse"],
  "h.kSteer": ["Virar", "Steer"],
  "h.kStick": ["Analógico", "Stick"],
  "h.kItem": ["Usar item", "Use item"],
  "h.kSpace": ["<kbd>Espaço</kbd>", "<kbd>Space</kbd>"],
  "h.kDrift": ["Derrapar", "Drift"],
  "h.kShiftL": ["<kbd>Shift</kbd> esq.", "Left <kbd>Shift</kbd>"],
  "h.kShiftR": ["<kbd>Shift</kbd> dir. / <kbd>0</kbd>", "Right <kbd>Shift</kbd> / <kbd>0</kbd>"],
  "h.kPause": ["Pausar", "Pause"],
  "h.kPauseKeys": ["<kbd>Esc</kbd> ou <kbd>P</kbd>", "<kbd>Esc</kbd> or <kbd>P</kbd>"],
  "h.iTurbo": ["<b>⚡ Turbo</b>: dispara para frente!", "<b>⚡ Turbo</b>: blast forward!"],
  "h.iTurbo3": ["<b>⚡⚡⚡ Turbo Triplo</b>: três turbos seguidos.", "<b>⚡⚡⚡ Triple Turbo</b>: three turbos in a row."],
  "h.iShield": ["<b>🛡️ Escudo</b>: protege de uma pegadinha.", "<b>🛡️ Shield</b>: blocks one hit."],
  "h.iStar": ["<b>⭐ Estrela</b>: invencível e super rápido.", "<b>⭐ Star</b>: unbeatable and super fast."],
  "h.iBanana": ["<b>🍌 Banana</b>: pegadinha deixada para trás.", "<b>🍌 Banana</b>: a slippery trap to leave behind."],
  "h.iOil": ["<b>🛢️ Óleo</b>: poça escorregadia.", "<b>🛢️ Oil</b>: a slippery puddle."],
  "h.iBox": ["<b>🎁 Caixa Falsa</b>: parece surpresa, mas é pegadinha!", "<b>🎁 Fake Box</b>: looks like a gift, but it's a trap!"],
  "h.iRocket": ["<b>🚀 Foguete</b>: persegue quem está na sua frente.", "<b>🚀 Rocket</b>: chases the racer ahead of you."],
  "h.iInk": ["<b>🦑 Tinta de Lula</b>: suja a tela de quem está na frente.", "<b>🦑 Squid Ink</b>: splats the screens of racers ahead."],
  "h.t1": ["<b>Derrape</b> nas curvas: as faíscas ficam <span style=\"color:#5cf\">azuis</span>, <span style=\"color:#fa3\">laranjas</span> e <span style=\"color:#d6f\">roxas</span>. Solte para ganhar turbo!", "<b>Drift</b> through corners: sparks turn <span style=\"color:#5cf\">blue</span>, <span style=\"color:#fa3\">orange</span> and <span style=\"color:#d6f\">purple</span>. Let go for a boost!"],
  "h.t2": ["<b>Largada turbo:</b> acelere quando aparecer o <b>2</b> na contagem.", "<b>Turbo start:</b> hit the gas when the countdown shows <b>2</b>."],
  "h.t3": ["<b>Moedas 🪙</b> deixam seu kart mais rápido (até 10).", "<b>Coins 🪙</b> make your kart faster (up to 10)."],
  "h.t4": ["<b>Setas amarelas</b> dão turbo e <b>rampas</b> fazem voar. Derrape no ar para uma <b>manobra</b>!", "<b>Yellow arrows</b> give you a boost and <b>ramps</b> send you flying. Drift in the air for a <b>trick</b>!"],
  "h.t5": ["Cuidado com <b>táxis, ônibus, camelos, cangurus</b>, hidrantes jorrando e bandos de pombos!", "Watch out for <b>taxis, buses, camels, kangaroos</b>, bursting hydrants and flocks of pigeons!"],
  "h.t6": ["Cada cidade tem <b>3 desafios ⭐</b>. Complete todos e dê a volta ao mundo!", "Every city has <b>3 challenges ⭐</b>. Beat them all around the world!"],
  "h.howOk": ["Entendi! 👍", "Got it! 👍"],
  "h.privacy": ["Privacidade", "Privacy"],
  "url.privacy": ["https://mmsmartinelli.github.io/jogo-marileo/privacidade.html", "https://mmsmartinelli.github.io/jogo-marileo/privacy.html"],
  "h.paused": ["Pausado", "Paused"],
  "h.resume": ["▶ Continuar", "▶ Resume"],
  "h.restart": ["🔄 Reiniciar corrida", "🔄 Restart race"],
  "h.quit": ["🏠 Sair para o menu", "🏠 Quit to menu"],
  "h.result": ["Resultado", "Results"],
  "h.tabTable": ["🏁 Classificação", "🏁 Standings"],
  "h.tabChal": ["⭐ Desafios", "⭐ Challenges"],
  "h.podium": ["🏆 Campeões da Copa! 🏆", "🏆 Cup Champions! 🏆"],
  "h.rotate": ["<b>📱</b>Gire o celular para jogar deitado", "<b>📱</b>Turn your phone sideways to play"],

  // ---------- carregando ----------
  "boot.karts": ["Pintando os karts...", "Painting the karts..."],
  "boot.cities": ["Desenhando as cidades...", "Drawing the cities..."],
  "boot.buildings": ["Construindo os prédios...", "Putting up the buildings..."],
  "boot.ready": ["Pronto!", "Ready!"],

  // ---------- configuração da corrida ----------
  "player": ["Jogador {n}", "Player {n}"],
  "pn": ["J{n}", "P{n}"],
  "paint.choose": ["Escolher pintura do kart", "Choose kart paint"],
  "paint.current": ["Pintura: {name}", "Paint: {name}"],
  "paint.btn": ["Pintura", "Paint"],
  "paint.titleFor": ["🎨 Pintura do kart: Jogador {n}", "🎨 Kart paint: Player {n}"],
  "stat.speed": ["Velocidade", "Speed"],
  "stat.accel": ["Aceleração", "Acceleration"],
  "stat.handling": ["Curvas", "Handling"],
  "stat.weight": ["Peso", "Weight"],
  "src.touch": ["Toque na tela", "Touch screen"],
  "src.kb1": ["Teclado W A S D", "Keyboard W A S D"],
  "src.kb2": ["Teclado Setas", "Keyboard Arrows"],
  "src.gp": ["Controle {n}", "Gamepad {n}"],
  "src.off": [" (desconectado)", " (not connected)"],
  "toast.padOn": ["🎮 Controle {n} conectado!", "🎮 Gamepad {n} connected!"],
  "toast.padOff": ["Controle {n} desconectado", "Gamepad {n} disconnected"],
  "toast.samePad": ["⚠️ Dois jogadores estão usando o mesmo controle!", "⚠️ Two players are using the same controls!"],
  "toast.mute": ["🔇 Som desligado", "🔇 Sound off"],
  "toast.unmute": ["🔊 Som ligado", "🔊 Sound on"],
  "toast.onlineFrame": ["O modo online funciona no app: mmsmartinelli.github.io/jogo-marileo", "Online play works in the app: mmsmartinelli.github.io/jogo-marileo"],
  "cup.atlantico": ["Copa Atlântico", "Atlantic Cup"],
  "cup.atlantico.short": ["Atlântico", "Atlantic"],
  "cup.europa": ["Copa Europa & Oriente", "Europe & Middle East Cup"],
  "cup.europa.short": ["Europa & Oriente", "Europe & Mid East"],
  "cup.asia": ["Copa Ásia & Oceania", "Asia & Oceania Cup"],
  "cup.asia.short": ["Ásia & Oceania", "Asia & Oceania"],
  "cup.fantasia": ["Copa Fantasia", "Fantasy Cup"],
  "cup.fantasia.short": ["Fantasia", "Fantasy"],
  "cup.infinita": ["Copa Infinita", "Infinite Cup"],
  "cup.infinita.short": ["Infinita", "Infinite"],
  "cup.infinitaN": ["Copa Infinita {n}", "Infinite Cup {n}"],
  "cup.bonus": [" (bônus)", " (bonus)"],
  "cup.best": ["Melhor: {place}", "Best: {place}"],
  "cup.bestPlace": ["Melhor: {place} lugar", "Best: {place} place"],
  "cup.new": ["Copa nova!", "New cup!"],
  "cup.ai": [" • Computador: {level}", " • Computer: {level}"],
  "daily.name": ["Desafio do Dia", "Daily Challenge"],
  "daily.card": ["Desafio do Dia", "Daily"],
  "daily.doneTip": ["Desafio de hoje feito! Amanhã tem pista nova.", "Today's challenge is done! New track tomorrow."],
  "daily.todoTip": ["Ganhe as 3 estrelas desta pista hoje", "Win all 3 stars on this track today"],
  "surprise.name": ["🎲 Surpresa", "🎲 Surprise"],
  "surprise.again": ["Sortear outra", "Try another"],
  "surprise.againTip": ["Sortear outra cidade surpresa", "Roll another surprise city"],

  // ---------- pinturas ----------
  "paint.classica": ["Clássica", "Classic"],
  "paint.noite": ["Noite", "Night"],
  "paint.fogo": ["Fogo", "Fire"],
  "paint.bronze": ["Bronze", "Bronze"],
  "paint.gelo": ["Gelo", "Ice"],
  "paint.doce": ["Algodão-Doce", "Cotton Candy"],
  "paint.prata": ["Prata", "Silver"],
  "paint.galaxia": ["Galáxia", "Galaxy"],
  "paint.ouro": ["Ouro", "Gold"],
  "need.noite": ["Ganhe 5 estrelas", "Win 5 stars"],
  "need.fogo": ["Complete 1 Desafio do Dia", "Beat 1 Daily Challenge"],
  "need.bronze": ["Ganhe uma medalha numa copa", "Win a medal in a cup"],
  "need.gelo": ["Ganhe 15 estrelas", "Win 15 stars"],
  "need.doce": ["Faça o Desafio do Dia 3 dias seguidos", "Beat the Daily Challenge 3 days in a row"],
  "need.prata": ["Ganhe 3 medalhas", "Win 3 medals"],
  "need.galaxia": ["Libere a Copa Infinita 5", "Unlock Infinite Cup 5"],
  "need.ouro": ["Ouro nas 3 copas da Volta ao Mundo", "Gold in all 3 world tour cups"],

  // ---------- personagens (os nomes são iguais nos dois idiomas) ----------
  "sp.leo": ["Leão", "Lion"],
  "sp.mari": ["Gatinha", "Kitty"],
  "sp.pipo": ["Panda", "Panda"],
  "sp.tuti": ["Sapo", "Frog"],
  "sp.fifi": ["Raposa", "Fox"],
  "sp.bento": ["Coelho", "Bunny"],
  "sp.pingo": ["Pinguim", "Penguin"],
  "sp.rex": ["Dino", "Dino"],

  // ---------- itens ----------
  "item.turbo": ["Turbo", "Turbo"],
  "item.turbo3": ["Turbo Triplo", "Triple Turbo"],
  "item.escudo": ["Escudo", "Shield"],
  "item.estrela": ["Estrela", "Star"],
  "item.banana": ["Banana", "Banana"],
  "item.oleo": ["Óleo", "Oil"],
  "item.caixa": ["Caixa Falsa", "Fake Box"],
  "item.foguete": ["Foguete", "Rocket"],
  "item.tinta": ["Tinta de Lula", "Squid Ink"],

  // ---------- durante a corrida ----------
  "race.go": ["JÁ!", "GO!"],
  "race.waiting": ["ESPERANDO OS AMIGOS...", "WAITING FOR FRIENDS..."],
  "race.ink": ["SPLASH!", "SPLASH!"],
  "race.poop": ["ECA! COCÔ DE POMBO!", "EWW! PIGEON POOP!"],
  "race.trick": ["MANOBRA!", "NICE TRICK!"],
  "race.finish": ["CHEGADA!", "FINISH!"],
  "race.first": ["1º LUGAR!", "1ST PLACE!"],
  "race.finishPlace": ["CHEGADA! {place}", "FINISH! {place}"],
  "race.finalLap": ["VOLTA FINAL!", "FINAL LAP!"],
  "race.lapN": ["VOLTA {n}", "LAP {n}"],
  "race.turboStart": ["LARGADA TURBO!", "TURBO START!"],
  "race.wrongWay": ["CONTRAMÃO!", "WRONG WAY!"],
  "hud.lap": ["Volta {n}/{total}", "Lap {n}/{total}"],
  "touch.steer": ["Arraste para virar", "Drag to steer"],
  "touch.gas": ["Acelerar", "Go"],
  "touch.brake": ["Frear", "Brake"],
  "touch.item": ["Item", "Item"],
  "touch.drift": ["Derrapar", "Drift"],

  // ---------- desafios das pistas ----------
  "ch.win": ["Vença a corrida!", "Win the race!"],
  "ch.winVolcano": ["Vença no vulcão!", "Win at the volcano!"],
  "ch.top2": ["Termine em 1º ou 2º", "Finish 1st or 2nd"],
  "ch.top3": ["Termine entre os 3 primeiros", "Finish in the top 3"],
  "ch.pigeons": ["Espante {n} bandos de pombos", "Scare off {n} flocks of pigeons"],
  "ch.coins": ["Colete {n} moedas", "Collect {n} coins"],
  "ch.coinsEnd": ["Termine com {n} moedas", "Finish with {n} coins"],
  "ch.boosts": ["Faça {n} mini-turbos derrapando", "Get {n} drift boosts"],
  "ch.hits": ["Acerte {n} adversários com itens", "Hit {n} rivals with items"],
  "ch.trick1": ["Faça uma manobra na rampa", "Do a trick off the ramp"],
  "ch.tricks": ["Faça {n} manobras nas rampas", "Do {n} tricks off the ramps"],
  "ch.crates": ["Não seja esmagado pelos caixotes", "Don't get squashed by the crates"],
  "ch.crushers": ["Não seja esmagado pelos pilões", "Don't get squashed by the crushers"],
  "ch.lava": ["Não caia na lava", "Don't fall in the lava"],
  "ch.boulder": ["Não bata em nenhuma rocha rolante", "Don't hit any rolling boulders"],
  "ch.vehicle": ["Não bata em nenhum veículo", "Don't hit any vehicles"],
  "ch.dogcart": ["Não bata no carrinho de cachorro-quente", "Don't hit the hot dog cart"],
  "ch.bonde": ["Não bata no bondinho", "Don't hit the streetcar"],
  "ch.crepe": ["Não bata no carrinho de crepe", "Don't hit the crepe cart"],
  "ch.bus": ["Não bata em nenhum ônibus", "Don't hit any buses"],
  "ch.taxi": ["Não bata em nenhum táxi", "Don't hit any taxis"],
  "ch.ramen": ["Não bata no carrinho de lámen", "Don't hit the ramen cart"],
  "ch.camel": ["Não esbarre em nenhum camelo", "Don't bump into any camels"],
  "ch.vespa": ["Não bata em nenhuma lambreta", "Don't hit any scooters"],
  "ch.canguru": ["Não esbarre em nenhum canguru", "Don't bump into any kangaroos"],
  "ch.supercarro": ["Não bata em nenhum carrão", "Don't hit any supercars"],
  "ch.tuktuk": ["Não bata em nenhum tuk-tuk", "Don't hit any tuk-tuks"],
  "ch.riquixa": ["Não bata em nenhum riquixá", "Don't hit any rickshaws"],
  "ch.vaca": ["Não esbarre em nenhuma vaca", "Don't bump into any cows"],

  // ---------- resultado ----------
  "res.chalTitle": ["⭐ Desafios — {track}", "⭐ Challenges — {track}"],
  "res.by": ["Conseguiu: {who}", "Done by: {who}"],
  "res.before": ["Já conquistado antes", "Already earned"],
  "res.notYet": ["Ainda não...", "Not yet..."],
  "res.dailyDone": ["DESAFIO DO DIA COMPLETO!", "DAILY CHALLENGE COMPLETE!"],
  "res.day1": ["🔥 {n} dia • Amanhã tem pista nova", "🔥 {n} day • New track tomorrow"],
  "res.days": ["🔥 {n} dias seguidos • Amanhã tem pista nova", "🔥 {n} days in a row • New track tomorrow"],
  "res.missing1": ["Falta 1 estrela nesta pista hoje", "1 star to go on this track today"],
  "res.missing": ["Faltam {n} estrelas nesta pista hoje", "{n} stars to go on this track today"],
  "res.totalStars": ["Total de estrelas:", "Total stars:"],
  "res.fixedOnly": [" (pistas fixas)", " (main tracks)"],
  "res.medals": [" • Medalhas: ", " • Medals: "],
  "res.times": ["⏱️ Tempos", "⏱️ Times"],
  "res.laps": ["Voltas: ", "Laps: "],
  "res.newRecord": ["NOVO RECORDE!", "NEW RECORD!"],
  "res.record": ["Recorde", "Record"],
  "res.newPaint": ["NOVA PINTURA LIBERADA: {name}!", "NEW PAINT UNLOCKED: {name}!"],
  "res.newPaintTip": ["Escolha no botão 🎨 do seu piloto", "Pick it with your racer's 🎨 button"],
  "res.you": ["você", "you"],
  "res.pts": ["{n} pts", "{n} pts"],
  "res.gpTitle": ["Corrida {n}/{total} — {track}", "Race {n}/{total} — {track}"],
  "res.playAgain": ["🔄 Jogar novamente", "🔄 Play again"],
  "res.rematch": ["⚡ Revanche: mesma pista", "⚡ Rematch: same track"],
  "res.next": ["▶ Próxima: {track}", "▶ Next: {track}"],
  "res.seePodium": ["🏆 Ver o pódio!", "🏆 See the podium!"],
  "res.exit": ["🏠 Sair", "🏠 Quit"],
  "res.again": ["🔄 Correr de novo", "🔄 Race again"],
  "res.otherTrack": ["🗺️ Outra pista", "🗺️ Other track"],
  "res.menu": ["🏠 Menu", "🏠 Menu"],
  "res.newLap": ["NOVO RECORDE DE VOLTA!", "NEW LAP RECORD!"],
  "res.bestLap": ["Melhor volta na pista: ", "Best lap on this track: "],
  "res.prevLap": ["Antes: {time}", "Before: {time}"],
  "res.bestPlace": ["Sua melhor colocação aqui: <b>{place}</b> (antes {prev})", "Your best finish here: <b>{place}</b> (was {prev})"],

  // ---------- pódio ----------
  "pod.champion": ["🏆 J{n} é o grande campeão! 🏆", "🏆 P{n} is the champion! 🏆"],
  "pod.medal1": ["Medalha de ouro na {cup}!", "Gold medal in the {cup}!"],
  "pod.medal2": ["Medalha de prata na {cup}!", "Silver medal in the {cup}!"],
  "pod.medal3": ["Medalha de bronze na {cup}!", "Bronze medal in the {cup}!"],
  "pod.needTop3": ["Termine entre os 3 primeiros para ganhar uma medalha.", "Finish in the top 3 to win a medal."],
  "pod.unlocked": ["🔓 Copa {n} liberada!", "🔓 Cup {n} unlocked!"],
  "pod.needUnlock": ["Termine entre os 3 primeiros para liberar a Copa {n}.", "Finish in the top 3 to unlock Cup {n}."],
  "pod.newPaint": ["🎨 Nova pintura: {names}!", "🎨 New paint: {names}!"],
  "pod.nextCup": ["▶ Próxima copa", "▶ Next cup"],
  "pod.retry": ["🔄 Tentar de novo", "🔄 Try again"],
  "pod.menu": ["🏠 Menu principal", "🏠 Main menu"],

  // ---------- online ----------
  "on.errRoom": ["Sala não encontrada. Confira o código.", "Room not found. Check the code."],
  "on.errTimeout": ["A sala não respondeu. Confira o código e a internet.", "The room didn't answer. Check the code and your internet."],
  "on.errNet": ["Sem conexão. Confira a internet e tente de novo.", "No connection. Check your internet and try again."],
  "on.errBrowser": ["Este navegador não permite jogar online.", "This browser can't play online."],
  "on.errOther": ["Não deu para conectar. Tente de novo.", "Couldn't connect. Try again."],
  "on.creating": ["Criando a sala...", "Creating the room..."],
  "on.typeCode": ["Digite o código de 4 letras da sala.", "Type the 4-letter room code."],
  "on.joining": ["Entrando na sala...", "Joining the room..."],
  "on.noAnswer": ["A sala não respondeu. Tente de novo.", "The room didn't answer. Try again."],
  "on.unstable": ["Conexão instável...", "Unstable connection..."],
  "on.friend": ["Um amigo", "A friend"],
  "on.joined": ["{name} entrou na sala!", "{name} joined the room!"],
  "on.left": ["{name} saiu da sala.", "{name} left the room."],
  "on.full": ["Essa sala já está cheia (8 jogadores).", "This room is full (8 players)."],
  "on.closed": ["O anfitrião fechou a sala.", "The host closed the room."],
  "on.shareText": ["Vem correr comigo no Race Cities! 🏁 Código da sala: {code}", "Come race me in Race Cities! 🏁 Room code: {code}"],
  "on.copied": ["Convite copiado! Cole no WhatsApp.", "Invite copied! Paste it in a message."],
  "on.code": ["Código da sala: {code}", "Room code: {code}"],
  "on.running": ["Corrida em andamento: você entra na próxima!", "Race in progress: you're in the next one!"],
  "on.waitFriend": ["Esperando amigo...", "Waiting..."],
  "on.host": [" • 👑 anfitrião", " • 👑 host"],
  "on.you": [" • você", " • you"],
  "on.nextRace": [" • próxima corrida", " • next race"],
  "on.hostAlone": ["Mande o código para os amigos. Você também pode correr sozinho contra o computador.", "Send the code to your friends. You can also race alone against the computer."],
  "on.hostReady": ["{n} jogadores na sala. Quando todos estiverem prontos, aperte CORRER!", "{n} players in the room. When everyone is ready, press RACE!"],
  "on.guestRace": ["🏁 Tem uma corrida acontecendo. Você entra na próxima!", "🏁 There's a race going on. You're in the next one!"],
  "on.guestWait": ["⏳ Esperando o anfitrião começar... Pista: {track} • {n} voltas", "⏳ Waiting for the host to start... Track: {track} • Laps: {n}"],

  // ---------- cidades e pistas ----------
  "city.osasco": ["Osasco", "Osasco"],
  "city.rio": ["Rio de Janeiro", "Rio de Janeiro"],
  "city.paris": ["Paris", "Paris"],
  "city.londres": ["Londres", "London"],
  "city.novayork": ["Nova York", "New York"],
  "city.toquio": ["Tóquio", "Tokyo"],
  "city.cairo": ["Cairo", "Cairo"],
  "city.roma": ["Roma", "Rome"],
  "city.sydney": ["Sydney", "Sydney"],
  "city.dubai": ["Dubai", "Dubai"],
  "city.agra": ["Agra", "Agra"],
  "city.pequim": ["Pequim", "Beijing"],
  "country.osasco": ["Brasil", "Brazil"],
  "country.rio": ["Brasil", "Brazil"],
  "country.paris": ["França", "France"],
  "country.londres": ["Reino Unido", "United Kingdom"],
  "country.novayork": ["Estados Unidos", "United States"],
  "country.toquio": ["Japão", "Japan"],
  "country.cairo": ["Egito", "Egypt"],
  "country.roma": ["Itália", "Italy"],
  "country.sydney": ["Austrália", "Australia"],
  "country.dubai": ["Emirados Árabes", "United Arab Emirates"],
  "country.agra": ["Índia", "India"],
  "country.pequim": ["China", "China"],
  "track.osasco": ["Super Osasco", "Super Osasco"],
  "track.vale": ["Vale Verdejante", "Green Valley"],
  "track.deserto": ["Deserto Dourado", "Golden Desert"],
  "track.neve": ["Pico Nevado", "Snowy Peak"],
  "track.doce": ["Reino Doce", "Candy Kingdom"],
  "track.vulcao": ["Vulcão Flamejante", "Blazing Volcano"],
  "track.night": ["{city} à Noite", "{city} by Night"],
  "track.sunset": ["{city} ao Pôr do Sol", "{city} at Sunset"],
  // nomes das pistas sorteadas: as duas listas têm o mesmo tamanho e a mesma ordem
  "names.osasco": [["Circuito da Ponte", "Volta do Dogão", "Avenida dos Pombos", "Corrida da Estação"], ["Bridge Circuit", "Hot Dog Loop", "Pigeon Avenue", "Station Run"]],
  "names.rio": [["Circuito do Cristo", "Volta de Copacabana", "Avenida da Praia", "Ladeira do Bondinho", "Grande Prêmio da Orla"], ["Christ Statue Circuit", "Copacabana Loop", "Beach Avenue", "Streetcar Hill", "Seafront Grand Prix"]],
  "names.paris": [["Circuito da Torre", "Volta do Arco", "Avenida dos Cafés", "Grande Prêmio do Rio Sena", "Passeio dos Croissants"], ["Tower Circuit", "Arch Loop", "Café Avenue", "River Seine Grand Prix", "Croissant Cruise"]],
  "names.londres": [["Circuito do Relógio", "Volta da Roda Gigante", "Grande Prêmio do Tâmisa", "Avenida dos Ônibus Vermelhos", "Passeio da Rainha"], ["Clock Tower Circuit", "Big Wheel Loop", "Thames Grand Prix", "Red Bus Avenue", "Queen's Drive"]],
  "names.novayork": [["Circuito da Estátua", "Volta dos Táxis", "Avenida dos Letreiros", "Grande Prêmio da Grande Maçã", "Corrida dos Arranha-Céus"], ["Statue Circuit", "Taxi Loop", "Billboard Avenue", "Big Apple Grand Prix", "Skyscraper Run"]],
  "names.toquio": [["Circuito da Torre Vermelha", "Volta das Cerejeiras", "Avenida dos Neons", "Grande Prêmio do Pagode", "Corrida do Portal"], ["Red Tower Circuit", "Cherry Blossom Loop", "Neon Avenue", "Pagoda Grand Prix", "Shrine Gate Run"]],
  "names.cairo": [["Circuito das Pirâmides", "Volta da Esfinge", "Rally do Faraó", "Avenida do Rio Nilo", "Corrida dos Camelos"], ["Pyramid Circuit", "Sphinx Loop", "Pharaoh Rally", "River Nile Avenue", "Camel Run"]],
  "names.roma": [["Circuito do Coliseu", "Volta dos Gladiadores", "Via das Fontes", "Grande Prêmio da Pizza", "Corrida dos Imperadores"], ["Colosseum Circuit", "Gladiator Loop", "Fountain Way", "Pizza Grand Prix", "Emperor Run"]],
  "names.sydney": [["Circuito da Ópera", "Volta do Porto", "Grande Prêmio do Canguru", "Avenida da Baía", "Corrida do Arco de Aço"], ["Opera House Circuit", "Harbor Loop", "Kangaroo Grand Prix", "Bay Avenue", "Steel Arch Run"]],
  "names.dubai": [["Circuito da Agulha", "Volta da Vela", "Grande Prêmio do Deserto", "Avenida dos Arranha-Céus", "Corrida da Moldura Dourada"], ["Needle Circuit", "Sail Loop", "Desert Grand Prix", "Skyscraper Avenue", "Golden Frame Run"]],
  "names.agra": [["Circuito do Palácio Branco", "Volta dos Jardins", "Grande Prêmio do Tuk-Tuk", "Avenida do Rio Yamuna", "Corrida do Forte Vermelho"], ["White Palace Circuit", "Garden Loop", "Tuk-Tuk Grand Prix", "Yamuna River Avenue", "Red Fort Run"]],
  "names.pequim": [["Circuito da Muralha", "Volta do Templo do Céu", "Grande Prêmio do Dragão", "Avenida das Lanternas", "Corrida do Panda"], ["Great Wall Circuit", "Temple of Heaven Loop", "Dragon Grand Prix", "Lantern Avenue", "Panda Run"]],

  // ---------- placas pintadas nas cidades (marcas de brincadeira; espaços do começo = lugar do desenho) ----------
  "sign.dogao": ["DOGÃO DO LEO", "LEO'S HOT DOGS"],
  "sign.mallMari": ["SHOPPING DA GATINHA", "KITTY MALL"],
  "sign.mallStar": ["MEGA SHOPPING ESTRELA", "MEGA STAR MALL"],
  "sign.mall": ["SHOPPING", "MALL"],
  "sign.condo": ["CONDOMÍNIO DAS FLORES", "FLOWER GARDENS"],
  "sign.lionCenter": ["   CENTRO DO LEÃO", "   LION CENTER"],
  "sign.lionBank": ["   BANCO DO LEÃO", "   LION BANK"],
  "sign.pigeonSquare": ["PRAÇA DOS POMBOS", "PIGEON SQUARE"],
  "sign.station": ["ESTAÇÃO OSASCO", "OSASCO STATION"],
  "sign.bridge": ["PONTE METÁLICA", "METAL BRIDGE"],
  "sign.beijing": ["PEQUIM", "BEIJING"],
  "sign.tokyo": ["TÓQUIO", "TOKYO"],
  "sign.rome": ["ROMA", "ROME"],
  "sign.lanternAlley": ["BECO DAS LANTERNAS", "LANTERN ALLEY"],
  "sign.drumTower": ["TORRE DO TAMBOR", "DRUM TOWER"],
  "sign.ticker": ["★ RACE CITIES ★ VOLTA AO MUNDO ★", "★ RACE CITIES ★ AROUND THE WORLD ★"],
  "signs.ny": [["SUCO DO LEÃO", "PIPOCA DA MARI", "TURBO BURGER", "SORVETE ESTRELA", "CINEMA DO PIPO", "TEATRO DO REX", "RACE CITIES", "PIZZA DO TUTI"], ["LION JUICE", "MARI'S POPCORN", "TURBO BURGER", "STAR ICE CREAM", "PIPO'S CINEMA", "REX THEATER", "RACE CITIES", "TUTI'S PIZZA"]],
  "signs.beijing": [["BOLINHOS LIN", "CHÁ DA LUA", "ESPETINHO DRAGÃO", "PATO DOURADO", "MACARRÃO MEI", "DOCES DA SORTE"], ["LIN DUMPLINGS", "MOON TEA", "DRAGON SKEWERS", "GOLDEN DUCK", "MEI NOODLES", "LUCKY SWEETS"]],
  // neon de Tóquio: a placa mostra só a PRIMEIRA palavra, uma letra embaixo da outra (até 7 letras)
  "signs.tokyo": [["LÁMEN DA MARI", "KARAOKÊ DO LEO", "SUSHI DO PINGO", "JOGOS TURBO", "MANGÁ DO PIPO", "CAFÉ DA FIFI", "DOCES DO BENTO", "TEMPURÁ DO REX", "PIPOCA NEKO", "ARCADE TUTI"], ["RAMEN BY MARI", "KARAOKE LEO", "SUSHI PINGO", "GAMES TURBO", "MANGA PIPO", "CAFE FIFI", "SWEETS BENTO", "TEMPURA REX", "POPCORN NEKO", "ARCADE TUTI"]],

  // ---------- intervalo comercial (continua desligado em js/ads-config.js) ----------
  "ad.aria": ["Anúncio", "Ad"],
  "ad.sponsored": ["Patrocinado", "Sponsored"],
  "ad.watch": [" • Assista e ganhe", " • Watch and earn"],
  "ad.more": ["Saiba mais", "Learn more"],
  "ad.cancel": ["Cancelar", "Cancel"],
  "ad.adults": ["Área para adultos", "For adults"],
  "ad.openSite": ["Abrir site do patrocinador?", "Open the sponsor's website?"],
  "ad.hold": ["Segure por {n} segundos", "Hold for {n} seconds"],
  "ad.rewardIn": ["Receber recompensa em {n}", "Get your reward in {n}"],
  "ad.continueIn": ["Continuar em {n}", "Continue in {n}"],
  "ad.reward": ["Receber recompensa ▶", "Get your reward ▶"],
  "ad.continue": ["Continuar ▶", "Continue ▶"]
  // TEXTOS-FIM
};

// ---------- idioma ----------
const KEY = 'marileo_lang'; // escolha guardada: 'pt' ou 'en'
const valid = l => (l === 'pt' || l === 'en' ? l : null);

// Idioma do aparelho. No app de iPhone quem informa é o próprio app (lá o navegador interno pode
// responder com o idioma do app, e não com o do aparelho).
export function deviceLang() {
  let l = '';
  try { l = (typeof window !== 'undefined' && window.IOSApp && window.IOSApp.lang) || navigator.language || ''; } catch (e) { /* fora do navegador */ }
  return !l || /^pt\b/i.test(l) ? 'pt' : 'en';
}

function chosenLang() {
  try { const s = valid(localStorage.getItem(KEY)); if (s) return s; } catch (e) { /* sem armazenamento */ }
  try { return valid(new URLSearchParams(location.search).get('lang')); } catch (e) { return null; }
}

export const lang = chosenLang() || deviceLang();
const IDX = lang === 'en' ? 1 : 0;

// Troca o idioma: guarda a escolha e recarrega o jogo (nomes das pistas e placas 3D são montados na abertura).
export function setLang(l) {
  if (!valid(l)) return;
  let saved = false;
  try { localStorage.setItem(KEY, l); saved = localStorage.getItem(KEY) === l; } catch (e) { /* sem armazenamento */ }
  if (l === lang) return;
  if (saved) { location.reload(); return; }
  const q = new URLSearchParams(location.search);
  q.set('lang', l);
  location.search = q.toString();
}

// ---------- frases ----------
export function t(key, vars) {
  const e = TEXTS[key];
  if (!e) { console.error(`texto não encontrado: ${key}`); return key; }
  const s = e[IDX];
  return vars && typeof s === 'string' ? s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : s;
}

// Colocação: 1º, 2º, 3º... / 1st, 2nd, 3rd...
export function ordSuffix(n) {
  if (IDX === 0) return 'º';
  const d = n % 100;
  if (d >= 11 && d <= 13) return 'th';
  return ['th', 'st', 'nd', 'rd'][n % 10] || 'th';
}
export const ordinal = n => `${n}${ordSuffix(n)}`;

// Textos fixos da página. Em português não mexe em nada.
export function applyPage(doc) {
  if (IDX === 0) return;
  doc.documentElement.lang = 'en';
  doc.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = t(el.dataset.i18n); });
  for (const [data, attr] of [['i18nAria', 'aria-label'], ['i18nPh', 'placeholder'], ['i18nAlt', 'alt'], ['i18nContent', 'content'], ['i18nHref', 'href']]) {
    const sel = `[data-${data.replace(/[A-Z]/g, c => '-' + c.toLowerCase())}]`;
    doc.querySelectorAll(sel).forEach(el => el.setAttribute(attr, t(el.dataset[data])));
  }
}
if (typeof document !== 'undefined') applyPage(document);
