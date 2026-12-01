import type { TextOverrideMap } from '../utils/srtEngine';

/**
 * Curated corrections for 38x03:
 * - Fixes YouTube automatic speech recognition (ASR) errors in English (Apu, Marge, Moe, Kwik-E-Mart, etc.)
 * - Adapts the automated Spanish translation into natural Español de España (es-ES):
 *   vosotros instead of ustedes, cacahuetes instead of maní, mechero instead of encendedor,
 *   truco o trato, Badulaque / Kwik-E-Mart, and restores mistranslated character names (Apu, Marge, Homer).
 */
export const EPISODE_38X03_OVERRIDES: TextOverrideMap = {
  '0:11': {
    en: "No candy, no pranks, 8:00 curfew, and the only party in town is this. Marge, I'm going to Moe's. Uh-uh. Remember, Moe",
    es: 'Nada de chuches, nada de bromas, toque de queda a las 8:00, y la única fiesta de la ciudad es esta. Marge, me voy al bar de Moe. Ni hablar. Recuerda que Moe',
  },
  '0:20': {
    en: "can't serve alcohol tonight. And that's fine. Halloween has been too fun for too long, right, liver? Thanks for being",
    es: 'no puede servir alcohol esta noche. Y me parece bien. Halloween ha sido demasiado divertido durante demasiado tiempo, ¿verdad, hígado? Gracias por tomártelo',
  },
  '0:29': {
    en: "such a good sport tonight. You know, we are invited to Van Houten's non-alcoholic booze cruise. Huh?",
    es: 'con tan buen humor esta noche. Por cierto, nos han invitado al crucero sin alcohol de los Van Houten. ¿Eh?',
  },
  '0:38': {
    en: "Ooh, that doesn't sound craptastic at all.",
    es: 'Uy, eso no suena nada pero nada a planazo de pacotilla.',
  },
  '1:11': {
    en: "What's up, player? Here for the spook-easy?",
    es: '¿Qué pasa, tío? ¿Vienes a la fiesta clandestina?',
  },
  '1:14': {
    en: "Ah, weren't you at least a little scared? This getup cost a fortune. Greetings, fellow revelers.",
    es: '¿Ah, no has pasado ni un poquito de miedo? Este disfraz me ha costado una fortuna. Saludos, compañeros de juerga.',
  },
  '1:21': {
    en: 'Nice costume. Beaker from the Muppets, right? Uh, no. There was an accident at the lab.',
    es: 'Buen disfraz. Beaker, el de los Teleñecos, ¿no? Eh, no. Hubo un accidente en el laboratorio.',
  },
  '1:57': {
    en: 'Sweet mother of mercy, what a party.',
    es: '¡Madre mía, vaya fiestón!',
  },
  '2:00': {
    en: 'You know how many sexy ketchup bottles I made out with? Three. Come on, Dracula. Get in the car.',
    es: '¿Sabes con cuántas botellas de kétchup sexis me he liado? Con tres. Vamos, Drácula. Sube al coche.',
  },
  '2:07': {
    en: 'No, no. We are far too inebriated to drive.',
    es: 'No, no. Vamos demasiado bebidos para conducir.',
  },
  '2:13': {
    en: 'Meet my latest invention: Glavin Mode.',
    es: 'Os presento mi último invento: el modo automático.',
  },
  '2:18': {
    en: "Oh, hey. While the car is self-driving, why don't we do a little self-drinking, eh? Oh, yeah.",
    es: 'Oye, ya que el coche se conduce solo, ¿por qué no nos dedicamos a beber nosotros? ¿Qué os parece? ¡Eso es!',
  },
  '2:32': {
    en: 'Manual mode selected. Crap!',
    es: 'Modo manual seleccionado. ¡Mierda!',
  },
  '2:44': {
    en: "Great Caesar's ghost!",
    es: '¡Por las barbas de César!',
  },
  '2:59': {
    en: 'What? Are you crazy? We have to call the police. Think about how this looks.',
    es: '¿Qué? ¿Estáis locos? ¡Tenemos que llamar a la policía! Pensad en la pinta que tiene esto.',
  },
  '3:20': {
    en: 'Oh, this feels wrong. I believe it was Kenny Loggins who once said, "Karma sharpens its blades on the bones of our',
    es: 'Esto no me da buena espina. Creo que fue Kenny Loggins quien dijo una vez: «El karma afila sus cuchillas sobre los huesos de nuestros',
  },
  '3:28': {
    en: 'sins." Shut up and heave the corpse. One, [groaning] two, three. Oh, I heard a crack.',
    es: 'pecados». ¡Cállate y tira el cadáver! Uno, [gruñidos] dos, tres. ¡Uy, cómo ha crujido!',
  },
  '3:55': {
    en: "Come on, kids. We've got to get to the Halloween store before the only costumes left are meta. Just sucks that the town is doing Halloween again.",
    es: 'Vamos, niños. Tenemos que llegar a la tienda de Halloween antes de que solo queden los disfraces raros. Qué rabia que vuelva a haber Halloween en la ciudad.',
  },
  '4:07': {
    en: "I'm afraid no costume can disguise my shame. Sounds good. Later, dude. Love you, Dad.",
    es: 'Me temo que ningún disfraz puede ocultar mi vergüenza. Vale, hasta luego, tío. Te quiero, papá.',
  },
  '4:44': {
    en: 'sins. Oh dear, we never should have dumped that body. [hiccup] Ever since that night, I [hiccup] developed a tic. Whenever',
    es: 'pecados. ¡Ay, Dios mío! Nunca debimos deshacernos de aquel cuerpo. [hipo] Desde esa noche, [hipo] me ha salido un tic. Cada vez que',
  },
  '4:51': {
    en: "I'm stressed, [hiccup] I break out in a series of slightly annoying... We get it.",
    es: 'me estreso, [hipo] empiezo a hacer una serie de ruidos un tanto molestos... Ya, ya lo hemos pillado.',
  },
  '4:57': {
    en: 'My life has fallen apart, too. Dewey broke up with me. He took our Lhasa Apsos. And one dark, lonely night, I found myself buying an Xbox.',
    es: 'Mi vida también se ha ido a pique. Dewey rompió conmigo. Se llevó nuestros perros. Y una noche oscura y solitaria, acabé comprándome una Xbox.',
  },
  '5:11': {
    en: "Unlike you blubbering babies, I've never been better. I got a raise, a certified pre-owned Porsche, and I have a new lady in my life.",
    es: 'A diferencia de vosotros, panda de llorones, yo nunca he estado mejor. Me han subido el sueldo, tengo un Porsche de segunda mano certificado y una mujer nueva en mi vida.',
  },
  '5:34': {
    en: 'Grab your baton, big dog. Show the maestro your skills.',
    es: 'Coge tu batuta, campeón. Enséñale al maestro de lo que eres capaz.',
  },
  '6:03': {
    en: 'From the orchestra pit...',
    es: 'Desde el foso de la orquesta...',
  },
  '6:18': {
    en: "No, not you. It couldn't be you.",
    es: 'No, tú no. No puedes ser tú.',
  },
  '6:29': {
    en: 'Your moves are pianissimo. Game over.',
    es: 'Tus movimientos son demasiado lentos. Se acabó la partida.',
  },
  '6:42': {
    en: "But fret not, for Dewey Largo's legacy will live on forever in the music of his students.",
    es: 'Pero no os preocupéis, el legado de Dewey Largo perdurará para siempre en la música de sus alumnos.',
  },
  '6:54': {
    en: 'I heard the killer carved up Largo like a fat Greek lamb. Who could have done something like this? Well, what if it\'s the man we left for dead?',
    es: 'He oído que el asesino descuartizó a Largo como a un cordero bien cebado. ¿Quién podría haber hecho algo así? ¿Y si es el hombre al que dimos por muerto?',
  },
  '7:08': {
    en: "No cops. I'm not throwing away my sweet-ass life for you cowards. Besides, if some freak wants to come after me, I'll",
    es: '¡Nada de policía! No pienso tirar mi vidorra por la borda por culpa de unos cobardes como vosotros. Además, si algún pirado viene a por mí,',
  },
  '7:17': {
    en: "be ready. And if you two pants-wetters even think of snitching, I'll be ready.",
    es: 'estaré preparado. Y si a vosotros dos se os ocurre chivaros, también estaré preparado.',
  },
  '7:25': {
    en: "I think it's safe to say that he's [hiccup] lost his mind.",
    es: 'Creo que podemos decir sin miedo a equivocarnos que [hipo] ha perdido el juicio.',
  },
  '7:28': {
    en: "What kind of a psycho strangles another person? Do you think it's possible that he's the one that killed Largo?",
    es: '¿Qué clase de psicópata estrangula a otra persona? ¿Creéis que es posible que él matara a Largo?',
  },
  '7:57': {
    en: 'Quick, hide!',
    es: '¡Rápido, escondeos!',
  },
  '8:33': {
    en: 'Homer, you have three seconds to get out of that closet before I fill it with lead.',
    es: 'Homer, tienes tres segundos para salir de ese armario antes de que lo llene de plomo.',
  },
  '9:11': {
    en: 'Hide! [screaming] Hide! Hide me!',
    es: '¡Escóndete! [gritos] ¡Escóndete! ¡Escóndeme!',
  },
  '9:18': {
    en: '[screaming]',
    es: '[gritos]',
  },
  '9:22': {
    en: 'Marge! Marge! Oh, thank God. We have to get out of here, Marge!',
    es: '¡Marge! ¡Marge! ¡Ay, menos mal! Tenemos que salir de aquí, ¡Marge!',
  },
  '9:36': {
    en: 'What? But I thought I— Shush. I need to unburden myself. It happened one year ago tonight.',
    es: '¿Qué? Pero yo creía que... ¡Chist! Necesito desahogarme. Ocurrió hace un año, esta misma noche.',
  },
  '9:46': {
    en: "I left the kids at a sitter's and went to the Van Houtens' boat party, which was a little livelier than I was expecting.",
    es: 'Dejé a los niños con una canguro y fui a la fiesta en barco de los Van Houten, que resultó ser bastante más animada de lo que esperaba.',
  },
  '11:18': {
    en: "And Disco Stu, man! We've got to get the kids and go somewhere safe. But where?",
    es: '¡Y a Disco Stu, tío! Tenemos que recoger a los niños e ir a un lugar seguro. ¿Pero adónde?',
  },
  '11:36': {
    en: 'All of my friends are dead. Tina Ballerina, Blue-Haired Lawyer, the man who says "yes" in a humorous fashion.',
    es: 'Todos mis amigos están muertos. Tina Ballerina, el abogado de pelo azul, el hombre que dice «sí» de forma graciosa.',
  },
  '11:44': {
    en: "We're getting slaughtered and you're not doing a damn thing about it.",
    es: 'Nos están masacrando y no hacéis absolutamente nada al respecto.',
  },
  '11:51': {
    en: 'Order! Now, we just received doorbell camera footage with a clear visual of the killer.',
    es: '¡Orden! Acabamos de recibir imágenes de una cámara de timbre donde se ve claramente al asesino.',
  },
  '11:58': {
    en: "Mamma mia, that's a spicy meatball.",
    es: '¡Mamma mia, qué albóndiga más picante!',
  },
  '12:04': {
    en: "Why, that's the costumed yutz my sponsor and I drunk-drove over last Halloween! I did the same thing. Huh?",
    es: '¡Anda, si es el tipo disfrazado al que mi padrino y yo atropellamos borrachos el Halloween pasado! A mí me pasó lo mismo. ¿Eh?',
  },
  '12:25': {
    en: "You weren't cool enough to accidentally kill a guy.",
    es: 'No molabas lo suficiente como para matar a alguien por accidente.',
  },
  '12:29': {
    en: "All right, don't worry, citizens. This twisted maniac—who I also kind of killed—is being hunted by every cop in",
    es: 'Muy bien, no os preocupéis, ciudadanos. Este maníaco retorcido —al que, por cierto, también maté yo un poco— está siendo buscado por toda la policía de',
  },
  '12:37': {
    en: "town. You're in the safest place you could possibly be.",
    es: 'la ciudad. Estáis en el lugar más seguro en el que podríais estar.',
  },
  '12:48': {
    en: "It's the Cyborg Reaper, the Electro-Pope, the Android Jesuit!",
    es: '¡Es la Parca Cíborg, el Electro-Papa, el Jesuita Androide!',
  },
  '12:57': {
    en: "Seriously, it's so obvious. I'm Daft Monk. You know, a monk plus the French electronica duo Daft Punk. It's a very clever pun.",
    es: 'En serio, es facilísimo. Soy Daft Monk. Ya sabéis, un monje («monk») más el dúo francés de electrónica Daft Punk. Es un juego de palabras muy ingenioso.',
  },
  '13:14': {
    en: 'I am [clears throat] the man you left for dead. I am the shame you tried to bury. I am the one you pretended never existed.',
    es: 'Soy [carraspea] el hombre al que disteis por muerto. Soy la vergüenza que intentasteis enterrar. Soy aquel cuya existencia fingisteis ignorar.',
  },
  '13:25': {
    en: 'I am Apu.',
    es: 'Soy Apu.',
  },
  '13:33': {
    en: "Apu! That's right. You thought you could just get rid of me, that I'd disappear,",
    es: '¡Apu! Exacto. ¿Creíais que podríais libraros de mí sin más, que desaparecería,',
  },
  '13:39': {
    en: "that there wouldn't be consequences for the horrible thing you did? Uh, what did we do again? It was exactly one year ago.",
    es: 'que no habría consecuencias por la atrocidad que cometisteis? Eh, ¿qué hicimos exactamente? Fue hace justo un año.',
  },
  '13:50': {
    en: 'I was enjoying the craziest night of my life. But little did I know, danger was right around the corner. I am a free droid!',
    es: 'Estaba disfrutando de la noche más loca de mi vida. Pero no imaginaba que el peligro acechaba a la vuelta de la esquina. ¡Soy libre!',
  },
  '13:59': {
    en: "Come on and wind me up. This is going to be so awesome, man.",
    es: '¡Venga, dame cuerda! Esto va a molar muchísimo, tío.',
  },
  '14:10': {
    en: 'Holy crap, we just killed a guy! We got to call the cops! No cops. We take this to our graves.',
    es: '¡Hostia, acabamos de matar a un tío! ¡Hay que llamar a la policía! Nada de policía. Esto nos lo llevamos a la tumba.',
  },
  '14:29': {
    en: 'Holy crap, we just killed a guy! We got to call the cops! No cops. We take this to our graves.',
    es: '¡Hostia, acabamos de matar a un tío! ¡Hay que llamar a la policía! Nada de policía. Esto nos lo llevamos a la tumba.',
  },
  '14:38': {
    en: 'Secret pact! Oh, yeah.',
    es: '¡Pacto secreto! ¡Toma ya!',
  },
  '15:07': {
    en: 'Real zombie! Holy crap, Chief, you just killed a guy!',
    es: '¡Un zombi de verdad! ¡Madre mía, jefe, acaba de matar a un hombre!',
  },
  '15:12': {
    en: 'We got to call the cops! No cops. We take this to our graves.',
    es: '¡Tenemos que llamar a la policía! Nada de policía. Esto nos lo llevamos a la tumba.',
  },
  '15:17': {
    en: 'Stretching the very limits of credulity, I was left for dead yet again. But not for the last time.',
    es: 'Llevando al límite lo creíble, me dieron por muerto una vez más. Pero no sería la última.',
  },
  '15:47': {
    en: 'Hi, floating body! Hi, Dr. Nick!',
    es: '¡Hola, cuerpo flotante! ¡Hola, doctor Nick!',
  },
  '15:56': {
    en: 'Twist the bunny ears, pull together. Bullet hole is gone forever!',
    es: 'Lazo de conejo, tira fuerte... ¡y el agujero de bala desaparece para siempre!',
  },
  '16:40': {
    en: 'I needed to get off that kooky island and back to Springfield. So, as soon as I healed, I got to work.',
    es: 'Necesitaba salir de esa isla de chiflados y volver a Springfield. Así que, en cuanto me recuperé, me puse manos a la obra.',
  },
  '17:00': {
    en: 'bring me back. I immediately ran home to my family, but they were gone. Then I went to the Kwik-E-Mart and was shocked to find it abandoned.',
    es: 'traerme de vuelta. Corrí enseguida a casa con mi familia, pero ya no estaban. Luego fui al Badulaque y me quedé de piedra al encontrarlo abandonado.',
  },
  '17:30': {
    en: "Apu, we're so sorry we left you for dead.",
    es: 'Apu, sentimos muchísimo haberte dado por muerto.',
  },
  '17:50': {
    en: "Enough! It is time for your reckoning. I am dousing this stage with Kwik-E-Mart kerosene, and I've sealed the doors with Kwik-E-Mart door chains.",
    es: '¡Basta! Ha llegado la hora de ajustar cuentas. Estoy rociando este escenario con queroseno del Badulaque y he sellado las puertas con cadenas del Badulaque.',
  },
  '18:01': {
    en: 'Karma has come to collect, and all of you will pay.',
    es: 'El karma ha venido a cobrarse la deuda y todos pagaréis.',
  },
  '18:05': {
    en: 'For karma sharpens its blades on the bones of our sins. That\'s where it\'s from! Apu said it to me when I got my',
    es: 'Porque el karma afila sus cuchillas sobre los huesos de nuestros pecados. ¡De ahí salía! Me lo dijo Apu cuando se me quedó',
  },
  '18:14': {
    en: "tongue stuck in the hot dog rollers. Apu, wait! Yes, we all played a part in this, but we don't all have to die. Just kill me.",
    es: 'la lengua atascada en los rodillos de las salchichas. ¡Apu, espera! Sí, todos tuvimos culpa, pero no tenemos que morir todos. Mátame solo a mí.',
  },
  '18:25': {
    en: 'You, Homer Simpson, would sacrifice yourself to save everyone else? I would expect that from Mr. Flanders, but not you.',
    es: '¿Tú, Homer Simpson, te sacrificarías para salvar a los demás? Eso me lo esperaría del señor Flanders, pero no de ti.',
  },
  '18:38': {
    en: "Apu, I'm just doing what the old Apu would have done. The guy who loved this town and everyone in it. You were on our",
    es: 'Apu, solo hago lo que habría hecho el viejo Apu. El tío que quería a esta ciudad y a toda su gente. Estuviste en nuestros',
  },
  '18:46': {
    en: 'bowling teams, our barbershop quartets, our dad-rock cover bands, and we took you for granted. I took you for',
    es: 'equipos de bolos, nuestros cuartetos de barbería, nuestros grupos de versiones... y te dimos por sentado. Yo te di por',
  },
  '18:54': {
    en: 'granted. You can hack me to bits if you want. Just give me the lighter first.',
    es: 'sentado. Puedes hacerme pedazos si quieres. Pero dame primero el mechero.',
  },
  '19:09': {
    en: 'Hot lighter! Oopsie.',
    es: '¡Quema el mechero! ¡Ups!',
  },
  '19:27': {
    en: 'This is on you, bro.',
    es: 'Esto es culpa tuya, tío.',
  },
  '19:32': {
    en: "Bye, honey. We're going trick-or-treating. Uh, which one of you has a peanut allergy again?",
    es: 'Adiós, cariño. Vamos a hacer truco o trato. Eh, ¿cuál de vosotros tenía alergia a los cacahuetes?',
  },
  '19:41': {
    en: "Apu, my man! What's shaking, Homer? I just had the most disturbing nightmare. Everyone in town killed me",
    es: '¡Apu, amigo! ¿Qué pasa, Homer? Acabo de tener una pesadilla espantosa. Toda la ciudad me mataba',
  },
  '19:48': {
    en: 'and tried to cover it up. It seemed so real. The whole town forgot about me.',
    es: 'e intentaba encubrirlo. Parecía tan real... Toda la ciudad se había olvidado de mí.',
  },
  '19:54': {
    en: '[clears throat]',
    es: '[carraspea]',
  },
  '19:56': {
    en: "Springfield loves you. And after all we've been through, I know I could never forget about you. Oh crap, that reminds",
    es: 'Springfield te quiere. Y después de todo lo que hemos pasado juntos, jamás podría olvidarme de ti. ¡Ostras! Eso me recuerda',
  },
  '20:04': {
    en: "me. I forgot to invite you to our Halloween party. Uh, it's BYOB, so these are on you. You got to come. I have to work.",
    es: 'que se me olvidó invitarte a nuestra fiesta de Halloween. Es de traer bebida, así que estas corren de tu cuenta. Tienes que venir. Tengo que trabajar.',
  },
  '20:12': {
    en: "Come on, Apu. It wouldn't be the same without you.",
    es: 'Venga, Apu. No sería lo mismo sin ti.',
  },
  '20:17': {
    en: "What the hey? I'll do it. A Halloween party sounds kind of fun. Plus, I feel like I haven't seen everyone in ages.",
    es: '¿Por qué no? Me apunto. Una fiesta de Halloween suena divertida. Además, siento que hace siglos que no veo a nadie.',
  },
  '20:34': {
    en: 'I sure am, Apu. I sure am.',
    es: 'Vaya si lo soy, Apu. Vaya si lo soy.',
  },
};
