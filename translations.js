// Each entry is [English source, Colombian Spanish, Brazilian Portuguese].
const copy = [
  ['Featured country','País destacado','País em destaque'],
  ['Colombia','Colombia','Colômbia'],
  ['02 / BRAZIL','02 / BRASIL','02 / BRASIL'],
  ['The sounds of','Los sonidos de','Os sons do'],
  ['Hear two voices tell a story over a viola, follow the curimbó drums in Pará, and listen for a cattle call from the sertão. Explore ten Brazilian traditions through the people who play them.','Escucha dos voces que cuentan una historia al son de la viola, sigue los tambores curimbó en Pará y descubre cómo se llama al ganado en el sertão. Explora diez tradiciones brasileñas de la mano de quienes las interpretan.','Ouça duas vozes contando um causo ao som da viola, acompanhe os curimbós no Pará e escute um aboio do sertão. Conheça dez tradições brasileiras com quem faz essa música.'],
  ["Explore Brazil", "Explora Brasil", "Explore o Brasil"],
  ["Brazil", "Brasil", "Brasil"],
  ["BRAZIL / VOL. 02", "BRASIL / VOL. 02", "BRASIL / VOL. 02"],
  ["Listen to Brazil", "Escucha Brasil", "Ouça o Brasil"],
  ["From two voices and a viola in São Paulo to a carimbó circle in Pará, follow ten ways people make music in Brazil. Each entry pairs a recording with something to listen for.", "De dos voces y una viola en São Paulo a una rueda de carimbó en Pará, recorre diez formas de hacer música en Brasil. Cada entrada combina una grabación con una pista para escucharla.", "De duas vozes e uma viola em São Paulo a uma roda de carimbó no Pará, conheça dez maneiras de fazer música no Brasil. Cada verbete traz uma gravação e uma sugestão do que escutar."],
  ["Brazil listening guide", "Guía de escucha de Brasil", "Guia de escuta do Brasil"],
  ["Listen on YouTube", "Escucha en YouTube", "Ouça no YouTube"],
  ["Cultural sources", "Fuentes culturales", "Fontes culturais"],
  ["COLOMBIA / BRAZIL", "COLOMBIA / BRASIL", "COLÔMBIA / BRASIL"],
  ["Latinidad — Music of Colombia and Brazil", "Latinidad — Músicas de Colombia y Brasil", "Latinidad — Músicas da Colômbia e do Brasil"],
  ["Explore music from Colombia and Brazil through artist performances, field recordings and listening guides, from bullerengue to carimbó and sertanejo.", "Explora las músicas de Colombia y Brasil a través de interpretaciones, grabaciones de campo y guías de escucha, del bullerengue al carimbó y al sertanejo.", "Explore as músicas da Colômbia e do Brasil com apresentações de artistas, gravações de campo e guias de escuta, do bullerengue ao carimbó e ao sertanejo."],
  ["In the 1929 moda de viola “Jorginho do Sertão”, two singers tell a story and the viola answers between verses. Follow the two voices again in “Pode Chorar”, a sertanejo universitário performance recorded in Goiânia in 2007.", "En la moda de viola «Jorginho do Sertão», de 1929, dos voces cuentan una historia y la viola responde entre estrofas. Vuelve a seguir las dos voces en «Pode Chorar», una interpretación de sertanejo universitário grabada en Goiânia en 2007.", "Na moda de viola “Jorginho do Sertão”, de 1929, duas vozes contam um causo e a viola responde entre as estrofes. Acompanhe de novo as duas vozes em “Pode Chorar”, gravação de sertanejo universitário feita em Goiânia em 2007."],
  ["In a carimbó circle, look down at the dancers’ feet. Their short turning steps make the pulse of the low curimbó drums visible. Watch Carimbó do Pará, a group from Santarém, in “Na Praça”.", "En una rueda de carimbó, fíjate en los pies de quienes bailan. Sus pasos cortos al girar hacen visible el pulso grave de los curimbós. Mira al grupo Carimbó do Pará, de Santarém, en «Na Praça».", "Numa roda de carimbó, repare nos pés de quem dança. Os passos curtos nas voltas tornam visível a pulsação grave dos curimbós. Veja o grupo Carimbó do Pará, de Santarém, no clipe “Na Praça”."],
  ["A vaqueiro can guide cattle with a long, bending call. Listen to the vowels change pitch in the “Aboios” chapter of the 1938 Paraíba collection. The São Paulo archive also preserves a 21-second call from Fazenda São José in Patos.", "Un vaqueiro puede guiar al ganado con un canto largo y ondulante. Escucha cómo cambia la altura de las vocales en el capítulo «Aboios» de la colección de Paraíba de 1938. El archivo de São Paulo conserva también un canto de 21 segundos de la Fazenda São José, en Patos.", "O vaqueiro conduz a boiada com um chamado longo e ondulado. Ouça como muda a altura das vogais na faixa “Aboios” da coletânea da Paraíba de 1938. O acervo de São Paulo também guarda um aboio de 21 segundos gravado na Fazenda São José, em Patos."],
  ["Northeastern Brazil", "Nordeste de Brasil", "Nordeste"],
  ["Forró can mean the dance gathering itself. At one you might hear baião, xote or xaxado. Start with “Baião” and follow the repeating pulse underneath Luiz Gonzaga’s sung invitation to dance.", "Forró puede nombrar el baile como encuentro. Allí se pueden oír baião, xote o xaxado. Empieza con «Baião» y sigue el pulso que se repite bajo la invitación a bailar de Luiz Gonzaga.", "Forró também é o nome da festa. Nela se pode dançar baião, xote ou xaxado. Comece por “Baião” e acompanhe a pulsação que se repete por baixo do convite de Luiz Gonzaga para dançar."],
  ["In this Afro-Bahian roda, watch the feet in the middle of the circle. The dancer’s small miudinho steps unfold against handclaps and a chorus answering the singer. UNESCO’s film takes us to the Recôncavo.", "En esta rueda afrobrasileña de Bahía, mira los pies de quien baila en el centro. Los pasos cortos del miudinho se dibujan entre las palmas y las respuestas del coro. La película de la UNESCO nos lleva al Recôncavo.", "Nesta roda afro-baiana, olhe para os pés de quem samba no meio. Os passos curtos do miudinho acompanham as palmas e o coro que responde ao canto. O filme da UNESCO nos leva ao Recôncavo."],
  ["Nação Porto Rico brings its court and percussion into the street. In the group’s baque virado, listen for the metal gonguê ringing above the deep alfaia drums in this Carnaval performance in Goiana.", "La Nação Porto Rico lleva su corte y su percusión a la calle. En el baque virado del grupo, escucha el repique metálico del gonguê sobre el sonido grave de las alfaias en esta actuación de carnaval en Goiana.", "A Nação Porto Rico leva sua corte e seu batuque para a rua. No baque virado da nação, procure o som metálico do gonguê por cima das batidas graves das alfaias nesta apresentação de Carnaval em Goiana."],
  ["On Jacob do Bandolim’s 1957 recording of “Cochichando”, try following the lowest moving line. Dino’s seven-string guitar plays little melodic answers called baixarias beneath the bandolim. Listen again with the bass as your lead.", "En la grabación de «Cochichando» de Jacob do Bandolim de 1957, sigue la línea grave que se mueve. La guitarra de siete cuerdas de Dino toca pequeñas respuestas melódicas, las baixarias, bajo el bandolim. Escucha otra vez siguiendo el bajo.", "Na gravação de “Cochichando” de Jacob do Bandolim, de 1957, siga a linha grave que se move. No violão de sete cordas, Dino desenha pequenas respostas melódicas, as baixarias, por baixo do bandolim. Ouça de novo seguindo o baixo."],
  ["Coastal Paraná and São Paulo", "Litoral de Paraná y São Paulo", "Litoral do Paraná e de São Paulo"],
  ["Coastal communities held fandango dances after mutirões, days of shared work. In a batido, the dancers become percussionists. Watch the wooden clogs strike the floor in this film from the Mandicuera association’s collection.", "En las comunidades costeras se bailaba fandango después de los mutirões, jornadas de trabajo colectivo. En el batido, quienes bailan también hacen percusión. Mira cómo los zuecos de madera golpean el suelo en esta película del acervo de la asociación Mandicuera.", "As comunidades do litoral faziam bailes de fandango depois dos mutirões de trabalho. No batido, quem dança também faz percussão. Repare nas batidas dos tamancos de madeira no assoalho neste filme do acervo da Associação Mandicuera."],
  ["In Ladário, mestre Sebastião de Souza Brandão sings toadas and shows the viola de cocho in his workshop. Its hollow body is carved from a single log. In a cururu circle, listen for a contrasting texture from the scraped ganzá.", "En Ladário, el maestro Sebastião de Souza Brandão canta toadas y muestra la viola de cocho en su taller. La caja se ahueca en un solo tronco. En una rueda de cururu, escucha el contraste con el sonido raspado del ganzá.", "Em Ladário, o mestre Sebastião de Souza Brandão canta toadas e mostra a viola de cocho em sua oficina. A caixa do instrumento é escavada numa só tora. Numa roda de cururu, escute o contraste com o som raspado do ganzá."],
  ["Rio’s bailes brought DJs, MCs and dancers together around powerful sound systems. In “Rap da Felicidade”, Cidinho & Doca sing about the freedom to live safely in their favela. Follow the refrain over the repeating electronic beat.", "En los bailes de Río, DJs, MCs y bailarines se reunían alrededor de potentes equipos de sonido. En «Rap da Felicidade», Cidinho & Doca cantan sobre la libertad de vivir en paz en su favela. Sigue el estribillo sobre la base electrónica que se repite.", "Nos bailes do Rio, DJs, MCs e dançarinos se encontravam ao som das equipes de som. Em “Rap da Felicidade”, Cidinho & Doca cantam sobre a liberdade de viver em paz na favela onde nasceram. Siga o refrão por cima da batida eletrônica que se repete."],
  ['Skip to music','Ir a la música','Ir para a música'],
  ['Latinidad, back to top','Latinidad, volver al inicio','Latinidad, voltar ao início'],
  ['Primary navigation','Navegación principal','Navegação principal'],
  ['Choose language','Elegir idioma','Escolher idioma'],
  ['Explore rhythms','Explorar ritmos','Explorar ritmos'],
  ['The story','La historia','A história'],
  ['Songs that travel','Canciones que viajan','Canções que viajam'],
  ['Next stop','Próxima parada','Próxima parada'],
  ['Open saved rhythms','Abrir ritmos guardados','Abrir ritmos salvos'],
  ['My rhythms','Mis ritmos','Meus ritmos'],
  ['THE LIVING RHYTHM ATLAS','EL ATLAS VIVO DE LOS RITMOS','O ATLAS VIVO DOS RITMOS'],
  ['01 / COLOMBIA','01 / COLOMBIA','01 / COLÔMBIA'],
  ['COLOMBIA','COLOMBIA','COLÔMBIA'],
  ['COLOMBIA / VOL. 01','COLOMBIA / VOL. 01','COLÔMBIA / VOL. 01'],
  ["04 / CARIBBEAN COAST", "04 / COSTA CARIBE", "04 / COSTA CARIBENHA"],
  ["CALL AND RESPONSE", "CANTO Y RESPUESTA", "CANTO E RESPOSTA"],
  ["One voice sings a line. The circle answers.", "Una voz canta un verso. La rueda responde.", "Uma voz canta um verso. A roda responde."],
  ["Listen for the cantadora and the chorus that answers her.", "Escucha a la cantadora y al coro que le responde.", "Ouça a cantadora e o coro que responde a ela."],
  ["As the dancers move, handclaps and the llamador hold the beat. The alegre drum plays around the sung phrases.", "Mientras se baila, las palmas y el llamador marcan el pulso. El tambor alegre juega con las frases del canto.", "Enquanto se dança, as palmas e o llamador marcam o pulso. O tambor alegre brinca com as frases do canto."],
  ["Afro-Colombian communities along the Caribbean coast have passed this sung dance from one generation to the next. You can hear it in María La Baja, Puerto Escondido and Necoclí.", "Las comunidades afrocolombianas de la costa Caribe han transmitido este baile cantado de generación en generación. Se escucha en María La Baja, Puerto Escondido y Necoclí.", "As comunidades afro-colombianas do litoral caribenho transmitem essa dança cantada de geração em geração. Ela pode ser ouvida em María La Baja, Puerto Escondido e Necoclí."],
  ["Watch the performance", "Ver la interpretación", "Assistir à apresentação"],
  ['FOUR SOUNDS, ONE JOURNEY','CUATRO SONIDOS, UN VIAJE','QUATRO SONS, UMA VIAGEM'],
  ['Editorial collage of Colombian percussion, accordion bellows and marimba bars','Collage editorial de percusión colombiana, fuelle de acordeón y barras de marimba','Colagem editorial de percussão colombiana, fole de sanfona e barras de marimba'],
  ['Editorial collage of Brazilian percussion and accordion forms','Collage editorial de percusión brasileña y formas de acordeón','Colagem editorial de percussão brasileira e formas de sanfona'],
  ['Feel a place','Siente un lugar','Sinta um lugar'],
  ['before','antes de','antes de'],
  ['you','hallar','achar'],
  ['find the words.','las palabras.','as palavras.'],
  ['One country, many pulses. Follow Colombia’s rhythms from the Caribbean coast to the Pacific. Hear where they began, where they traveled, and the artists who carry them forward.','Un país, muchos pulsos. Sigue los ritmos de Colombia desde la costa Caribe hasta el Pacífico. Descubre dónde nacieron, adónde viajaron y quiénes los mantienen vivos.','Um país, muitos pulsos. Siga os ritmos da Colômbia da costa caribenha ao Pacífico. Descubra onde nasceram, por onde viajaram e quem os mantém vivos.'],
  ['Explore Colombia','Explora Colombia','Explore a Colômbia'],
  ['What is Latinidad?','¿Qué es Latinidad?','O que é Latinidad?'],
  ['SIDE A • 01','LADO A • 01','LADO A • 01'],
  ['CURATED JOURNEY','PERCURSO CURADO','JORNADA CURADA'],
  ['LATIN AMERICA / VOL. 01','AMÉRICA LATINA / VOL. 01','AMÉRICA LATINA / VOL. 01'],
  ['LATIN AMERICA / VOL. 02','AMÉRICA LATINA / VOL. 02','AMÉRICA LATINA / VOL. 02'],
  ['SCROLL TO LISTEN CLOSER','DESLIZA PARA ESCUCHAR MEJOR','ROLE PARA OUVIR DE PERTO'],
  ['BRASIL NEXT','BRASIL DESPUÉS','BRASIL EM SEGUIDA'],
  ['ONE COUNTRY, MANY PULSES','UN PAÍS, MUCHOS PULSOS','UM PAÍS, MUITOS PULSOS'],
  ['THE IDEA','LA IDEA','A IDEIA'],
  ['A map you','Un mapa que','Um mapa que'],
  ['can feel.','se siente.','se sente.'],
  ['Music does not stop at a border. It travels through people, places, memory and reinvention.','La música no se detiene en una frontera. Viaja con las personas, los lugares, la memoria y la reinvención.','A música não para na fronteira. Ela viaja com pessoas, lugares, memórias e reinvenções.'],
  ['Latinidad begins in Colombia with four listening doors. Each opens onto a region, a history and a sound. Save what moves you, trace the songs that traveled, then hear the artists on YouTube.','Latinidad comienza en Colombia con cuatro puertas para escuchar. Cada una abre una región, una historia y un sonido. Guarda lo que te mueve, sigue las canciones que viajaron y descubre a sus artistas en YouTube.','Latinidad começa na Colômbia com quatro portas de escuta. Cada uma revela uma região, uma história e um som. Salve o que mexe com você, siga as canções que viajaram e descubra os artistas no YouTube.'],
  ['Choose your first rhythm','Elige tu primer ritmo','Escolha seu primeiro ritmo'],
  ['CARIBBEAN','CARIBE','CARIBE'],
  ['SOUTH PACIFIC','PACÍFICO SUR','PACÍFICO SUL'],
  ['THE SOUNDS','LOS SONIDOS','OS SONS'],
  ['START SOMEWHERE. GO EVERYWHERE.','EMPIEZA EN UN LUGAR. VE A TODOS.','COMECE EM UM LUGAR. VÁ A TODOS.'],
  ['Choose your','Elige tu','Escolha seu'],
  ['rhythm.','ritmo.','ritmo.'],
  ['Four sounds, four points of entry. Tap a card to meet the artists, or save it for later.','Cuatro sonidos, cuatro formas de entrar. Toca una tarjeta para conocer a los artistas o guárdala para después.','Quatro sons, quatro portas de entrada. Toque em um cartão para conhecer os artistas ou salve para depois.'],
  ['01 / CARIBBEAN COAST','01 / COSTA CARIBE','01 / COSTA CARIBENHA'],
  ['02 / GREATER MAGDALENA','02 / GRAN MAGDALENA','02 / GRANDE MAGDALENA'],
  ['03 / SOUTH PACIFIC','03 / PACÍFICO SUR','03 / PACÍFICO SUL'],
  ['THE GATHERING PULSE','EL PULSO DEL ENCUENTRO','O PULSO DO ENCONTRO'],
  ['THE STORYTELLER','EL NARRADOR','O CONTADOR DE HISTÓRIAS'],
  ['THE SHARED CURRENT','LA CORRIENTE COMPARTIDA','A CORRENTE COMPARTILHADA'],
  ['Drums, movement and a rhythm that keeps finding new lives.','Tambores, movimiento y un ritmo que no deja de reinventarse.','Tambores, movimento e um ritmo que continua se reinventando.'],
  ['An accordion carries stories across towns and generations.','Un acordeón lleva historias de pueblo en pueblo y de generación en generación.','Uma sanfona leva histórias entre cidades e gerações.'],
  ['Wood, drums and voices make room for collective memory.','Madera, tambores y voces dan lugar a la memoria colectiva.','Madeira, tambores e vozes dão espaço à memória coletiva.'],
  ['Meet the sound','Conoce el sonido','Conheça o som'],
  ['LISTEN CLOSER','ESCUCHA DE CERCA','OUÇA DE PERTO'],
  ['A gathering rhythm, made for movement and constantly reimagined.','Un ritmo de encuentro, hecho para moverse y reinventarse sin parar.','Um ritmo de encontro, feito para dançar e se reinventar sem parar.'],
  ['On Colombia’s Caribbean coast, cumbia is part of a rich musical exchange. The sound has traveled widely, yet its percussion and dance remain an invitation to gather.','En la costa Caribe colombiana, la cumbia forma parte de un rico intercambio musical. Ha viajado lejos, pero su percusión y su baile siguen invitando al encuentro.','Na costa caribenha da Colômbia, a cúmbia faz parte de um rico intercâmbio musical. O som viajou longe, mas sua percussão e sua dança continuam convidando ao encontro.'],
  ['THE STORY OF THE SOUND','LA HISTORIA DEL SONIDO','A HISTÓRIA DO SOM'],
  ['DRUMS','TAMBORES','TAMBORES'],
  ['DANCE','BAILE','DANÇA'],
  ['Read the cultural source','Consulta la fuente cultural','Leia a fonte cultural'],
  ['A PLACE TO BEGIN','UN PUNTO DE PARTIDA','UM PONTO DE PARTIDA'],
  ['Meet the artists.','Conoce a los artistas.','Conheça os artistas.'],
  ['ON YOUTUBE ↗','EN YOUTUBE ↗','NO YOUTUBE ↗'],
  ['Artist selections trace different approaches to the sound. YouTube opens in a new tab.','Estos artistas muestran distintas formas de explorar el sonido. YouTube se abre en otra pestaña.','Estes artistas mostram diferentes caminhos para o som. O YouTube abre em outra aba.'],
  ['THE MUSIC TRAVELS','LA MÚSICA VIAJA','A MÚSICA VIAJA'],
  ['FROM ONE PLACE TO ANOTHER','DE UN LUGAR A OTRO','DE UM LUGAR A OUTRO'],
  ['Songs in','Canciones en','Canções em'],
  ['motion.','movimiento.','movimento.'],
  ['Some songs are retold. Some rhythms become a new local language. Follow four examples of music moving through Colombia and beyond.','Algunas canciones vuelven a contarse. Algunos ritmos se convierten en un nuevo lenguaje local. Sigue cuatro ejemplos de música que viaja por Colombia y más allá.','Algumas canções ganham novas versões. Alguns ritmos viram uma nova linguagem local. Acompanhe quatro exemplos de música que circula pela Colômbia e além.'],
  ['PERÚ / TEXAS / ECUADOR','PERÚ / TEXAS / ECUADOR','PERU / TEXAS / EQUADOR'],
  ['01 / SONG RETOLD','01 / CANCIÓN REINTERPRETADA','01 / CANÇÃO REINTERPRETADA'],
  ['GREATER MAGDALENA → THE WORLD','GRAN MAGDALENA → EL MUNDO','GRANDE MAGDALENA → O MUNDO'],
  ['Emiliano Zuleta wrote this vallenato after a musical rivalry with Lorenzo Morales. Decades later, Carlos Vives reinterpreted it for a new audience. The story stayed; the arrangement moved.','Emiliano Zuleta compuso este vallenato tras una rivalidad musical con Lorenzo Morales. Décadas después, Carlos Vives lo reinterpretó para otro público. La historia siguió; el arreglo cambió.','Emiliano Zuleta compôs este vallenato após uma rivalidade musical com Lorenzo Morales. Décadas depois, Carlos Vives o reinterpretou para um novo público. A história permaneceu; o arranjo mudou.'],
  ['Hear Carlos Vives on YouTube ↗','Escucha a Carlos Vives en YouTube ↗','Ouça Carlos Vives no YouTube ↗'],
  ['Read the history ↗','Lee la historia ↗','Leia a história ↗'],
  ['02 / RHYTHM REIMAGINED','02 / RITMO REINVENTADO','02 / RITMO REINVENTADO'],
  ['COLOMBIA → TEXAS & MEXICO','COLOMBIA → TEXAS Y MÉXICO','COLÔMBIA → TEXAS E MÉXICO'],
  ['Selena made cumbia part of her Tejano sound. Her 1990 recording reached listeners in Mexico and shows how a Colombian-rooted rhythm could become something unmistakably her own.','Selena incorporó la cumbia a su sonido tejano. Su grabación de 1990 llegó al público mexicano y muestra cómo un ritmo de raíces colombianas pudo transformarse en algo inconfundiblemente suyo.','Selena incorporou a cúmbia ao seu som tejano. Sua gravação de 1990 chegou ao público mexicano e mostra como um ritmo de raízes colombianas pôde ganhar uma identidade só dela.'],
  ['Hear Selena on YouTube ↗','Escucha a Selena en YouTube ↗','Ouça Selena no YouTube ↗'],
  ['03 / A NEW LOCAL LANGUAGE','03 / UN NUEVO LENGUAJE LOCAL','03 / UMA NOVA LINGUAGEM LOCAL'],
  ['COLOMBIA → PERÚ','COLOMBIA → PERÚ','COLÔMBIA → PERU'],
  ['Peruvian musicians took up cumbia and blended its pulse with rock, huayno and electric guitar. Los Mirlos offer a doorway into the adventurous sound that grew from that exchange.','Músicos peruanos tomaron la cumbia y mezclaron su pulso con rock, huayno y guitarra eléctrica. Los Mirlos abren la puerta al sonido aventurero que nació de ese intercambio.','Músicos peruanos abraçaram a cúmbia e misturaram seu pulso com rock, huayno e guitarra elétrica. Los Mirlos abrem a porta para o som inventivo que nasceu dessa troca.'],
  ['Hear Los Mirlos on YouTube ↗','Escucha a Los Mirlos en YouTube ↗','Ouça Los Mirlos no YouTube ↗'],
  ['04 / SHARED WATERS','04 / AGUAS COMPARTIDAS','04 / ÁGUAS COMPARTILHADAS'],
  ['COLOMBIA ↔ ECUADOR','COLOMBIA ↔ ECUADOR','COLÔMBIA ↔ EQUADOR'],
  ['Marimba traditions belong to communities along both sides of the South Pacific coast. Grupo Naidy’s recording is a listening doorway into a living practice of voices, wood and drums.','Las tradiciones de marimba pertenecen a comunidades de ambos lados de la costa del Pacífico sur. La grabación de Grupo Naidy abre una puerta a esta práctica viva de voces, madera y tambores.','As tradições de marimba pertencem às comunidades dos dois lados da costa sul do Pacífico. A gravação do Grupo Naidy abre uma porta para essa prática viva de vozes, madeira e tambores.'],
  ['Hear Grupo Naidy on YouTube ↗','Escucha a Grupo Naidy en YouTube ↗','Ouça o Grupo Naidy no YouTube ↗'],
  ['A rhythm’s route is never a straight line. These are selected listening paths, with sources beside each story.','La ruta de un ritmo nunca es una línea recta. Estos son recorridos de escucha seleccionados, con fuentes junto a cada historia.','O caminho de um ritmo nunca é uma linha reta. Estes são percursos de escuta selecionados, com fontes junto de cada história.'],
  ['THE ATLAS CONTINUES','EL ATLAS CONTINÚA','O ATLAS CONTINUA'],
  ['Next stop:','Próxima parada:','Próxima parada:'],
  ['Brasil.','Brasil.','Brasil.'],
  ['We begin in Colombia. Then the journey turns to Brazil, where another set of regions, histories and rhythms waits to be heard.','Comenzamos en Colombia. Luego viajamos a Brasil, donde esperan otras regiones, historias y ritmos por descubrir.','Começamos na Colômbia. Depois seguimos para o Brasil, onde outras regiões, histórias e ritmos esperam para ser ouvidos.'],
  ['EM BREVE','PRÓXIMAMENTE','EM BREVE'],
  ['An atlas of living rhythms.','Un atlas de ritmos vivos.','Um atlas de ritmos vivos.'],
  ['Listen with curiosity. Follow the artists.','Escucha con curiosidad. Sigue a los artistas.','Ouça com curiosidade. Acompanhe os artistas.'],
  ['MADE FOR THE JOURNEY','HECHO PARA EL VIAJE','FEITO PARA A VIAGEM'],
  ['BACK TO TOP ↑','VOLVER ARRIBA ↑','VOLTAR AO TOPO ↑'],
  ['YOUR LISTENING TRAIL','TU RUTA DE ESCUCHA','SEU CAMINHO DE ESCUTA'],
  ['Close saved rhythms','Cerrar ritmos guardados','Fechar ritmos salvos'],
  ['Saved on this device. Your choices stay here when you return.','Guardados en este dispositivo. Tus elecciones seguirán aquí cuando regreses.','Salvos neste dispositivo. Suas escolhas estarão aqui quando você voltar.'],
  // Rhythm descriptions and YouTube artist roles are rendered by script.js.
  ['On Colombia’s Caribbean coast, cumbia lives among a rich exchange of dance, percussion and melody. It has traveled widely and keeps taking new forms while inviting people into the circle.','En la costa Caribe colombiana, la cumbia vive en un rico intercambio de baile, percusión y melodía. Ha viajado lejos y sigue tomando nuevas formas mientras invita a todos a la rueda.','Na costa caribenha da Colômbia, a cúmbia vive em um rico intercâmbio de dança, percussão e melodia. Viajou longe e continua ganhando novas formas enquanto convida todos para a roda.'],
  ['Cumbia’s many forms grew from centuries of encounter among Indigenous, African and mixed communities on Colombia’s Caribbean coast. Gaita flutes, drums and dance carry different local histories within the wider sound.','Las muchas formas de la cumbia surgieron de siglos de encuentro entre comunidades indígenas, africanas y mestizas en la costa Caribe colombiana. Las gaitas, los tambores y el baile guardan distintas historias locales dentro de este sonido.','As muitas formas da cúmbia nasceram de séculos de encontro entre comunidades indígenas, africanas e mestiças na costa caribenha da Colômbia. Flautas gaita, tambores e dança carregam histórias locais distintas dentro desse universo sonoro.'],
  ['Traditional voice','Voz tradicional','Voz tradicional'],
  ['Orchestral classic','Clásico orquestal','Clássico orquestral'],
  ['Contemporary fusion','Fusión contemporánea','Fusão contemporânea'],
  ['A storyteller’s music carried by accordion, drum and memory.','Música de narradores llevada por el acordeón, el tambor y la memoria.','Música de contadores de histórias, levada pela sanfona, pelo tambor e pela memória.'],
  ['Traditional vallenato grew from the cultural currents of northern Colombia. Its songs carry wit, longing and everyday stories, with accordion, caja and guacharaca at the center of the sound.','El vallenato tradicional creció entre las corrientes culturales del norte de Colombia. Sus canciones llevan humor, añoranza e historias cotidianas, con acordeón, caja y guacharaca en el centro del sonido.','O vallenato tradicional cresceu das correntes culturais do norte da Colômbia. Suas canções trazem humor, saudade e histórias do cotidiano, com sanfona, caja e guacharaca no centro do som.'],
  ['In the Greater Magdalena region, songs of cowherders met African chants, Indigenous dance rhythms, Spanish verse and instruments of European origin. Traditional vallenato tells stories through four airs: paseo, son, merengue and puya.','En el Gran Magdalena, los cantos de vaqueros se encontraron con cantos africanos, ritmos de baile indígenas, versos españoles e instrumentos de origen europeo. El vallenato tradicional cuenta historias a través de cuatro aires: paseo, son, merengue y puya.','Na região do Grande Magdalena, cantos de vaqueiros se encontraram com cantos africanos, ritmos de dança indígenas, versos espanhóis e instrumentos de origem europeia. O vallenato tradicional conta histórias em quatro ares: paseo, son, merengue e puya.'],
  ['ACCORDION','ACORDEÓN','SANFONA'],
  ['STORIES','HISTORIAS','HISTÓRIAS'],
  ['Vallenato voice','Voz del vallenato','Voz do vallenato'],
  ['Contemporary interpretation','Interpretación contemporánea','Interpretação contemporânea'],
  ['Modern vallenato','Vallenato moderno','Vallenato moderno'],
  ['Wood, drums and voices in a tradition shared across the Pacific.','Madera, tambores y voces en una tradición compartida a lo largo del Pacífico.','Madeira, tambores e vozes em uma tradição compartilhada ao longo do Pacífico.'],
  ['Marimba music and traditional chants are woven into community life in Colombia’s South Pacific and Ecuador’s Esmeraldas province. Palm-wood keys, drums and voices carry celebrations, ritual and collective memory.','La música de marimba y los cantos tradicionales forman parte de la vida comunitaria en el Pacífico sur colombiano y la provincia ecuatoriana de Esmeraldas. Teclas de madera de palma, tambores y voces acompañan celebraciones, rituales y memoria colectiva.','A música de marimba e os cantos tradicionais fazem parte da vida comunitária no Pacífico sul colombiano e na província equatoriana de Esmeraldas. Teclas de madeira de palmeira, tambores e vozes acompanham celebrações, rituais e a memória coletiva.'],
  ['In Afro-descendant communities along the Pacific coast, palm-wood marimba, drums, maracas and singing accompany ritual, celebration and daily life. This tradition belongs to communities in both Colombia and Ecuador.','En las comunidades afrodescendientes de la costa del Pacífico, la marimba de madera de palma, los tambores, las maracas y el canto acompañan rituales, celebraciones y la vida cotidiana. Esta tradición pertenece a comunidades de Colombia y Ecuador.','Nas comunidades afrodescendentes da costa do Pacífico, a marimba de madeira de palmeira, os tambores, as maracas e o canto acompanham rituais, celebrações e o cotidiano. Essa tradição pertence a comunidades da Colômbia e do Equador.'],
  ['VOICE','VOCES','VOZES'],
  ['COLOMBIA + ECUADOR','COLOMBIA + ECUADOR','COLÔMBIA + EQUADOR'],
  ['Pacific voices','Voces del Pacífico','Vozes do Pacífico'],
  ['Pacific ensemble','Ensamble del Pacífico','Conjunto do Pacífico'],
  ['Contemporary Pacific sound','Sonido contemporáneo del Pacífico','Som contemporâneo do Pacífico'],
  ['Your trail starts with one sound.','Tu ruta comienza con un sonido.','Seu caminho começa com um som.'],
  ['Tap a heart on any rhythm card to keep it close.','Toca el corazón de cualquier tarjeta para guardarla.','Toque no coração de qualquer cartão para salvá-lo.']
];

const translations = { es: new Map(copy.map(([en, es]) => [en, es])), 'pt-BR': new Map(copy.map(([en, , pt]) => [en, pt])) };
const supported = ['en', 'es', 'pt-BR'];
const urlLang = new URLSearchParams(location.search).get('lang');
let storedLang;
try { storedLang = localStorage.getItem('latinidad-language'); } catch (_) {}
let currentLang = supported.includes(urlLang) ? urlLang : supported.includes(storedLang) ? storedLang : navigator.language.toLowerCase().startsWith('pt') ? 'pt-BR' : navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en';
const sourceNodes = [];
const sourceAttributes = [];
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
while (walker.nextNode()) {
  const node = walker.currentNode;
  if (node.nodeValue.trim()) sourceNodes.push([node, node.nodeValue]);
}
document.querySelectorAll('[aria-label], [title], [alt]').forEach(el => {
  for (const name of ['aria-label', 'title', 'alt']) if (el.hasAttribute(name)) sourceAttributes.push([el, name, el.getAttribute(name)]);
});

function t(source) { return translations[currentLang]?.get(source) || source; }
function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === currentLang)));
  sourceNodes.forEach(([node, original]) => {
    const match = original.match(/^(\s*)([\s\S]*?)(\s*)$/);
    node.nodeValue = match[1] + t(match[2]) + match[3];
  });
  sourceAttributes.forEach(([el, name, original]) => el.setAttribute(name, t(original)));
  const pageTitle = t("Latinidad — Music of Colombia and Brazil");
  const description = t("Explore music from Colombia and Brazil through artist performances, field recordings and listening guides, from bullerengue to carimbó and sertanejo.");
  document.title = pageTitle;
  document.querySelector('meta[name="description"]').content = description;
  document.querySelector('meta[property="og:title"]').content = pageTitle;
  document.querySelector('meta[property="og:description"]').content = description;
  document.querySelector('meta[property="og:locale"]')?.setAttribute('content', currentLang === 'pt-BR' ? 'pt_BR' : currentLang === 'es' ? 'es_CO' : 'en_US');
  const localizedUrl = 'https://www.luana.systems/musiclatinidad' + (currentLang === 'en' ? '' : `?lang=${currentLang}`);
  document.querySelector('link[rel="canonical"]').href = localizedUrl;
  document.querySelector('meta[property="og:url"]').content = localizedUrl;
}
function setLanguage(lang) {
  if (!supported.includes(lang)) return;
  currentLang = lang;
  const url = new URL(location.href);
  if (lang === 'en') url.searchParams.delete('lang'); else url.searchParams.set('lang', lang);
  history.replaceState(null, '', url.pathname + url.search + url.hash);
  try { localStorage.setItem('latinidad-language', lang); } catch (_) {}
  applyLanguage();
  document.dispatchEvent(new CustomEvent('latinidad:languagechange'));
}
document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
applyLanguage();
window.LatinidadI18n = { t, get lang() { return currentLang; } };
