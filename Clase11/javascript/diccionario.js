$(document).ready(function () {

    $('#btnBuscar').on('click', function () {
        const palabra = $('#palabra').val().trim();

        const $significado = $('#significado');
        const $ejemplo = $('#ejemplo');
        const $audio = $('#audio');

        $significado.text('Significa');
        $ejemplo.text('Ejemplos de uso');
        $audio.text('audio mp3').empty().text('audio mp3');

        if (!palabra) {
            $significado.text('Debe digitar una palabra para buscar.');
            $ejemplo.text('');
            $audio.text('');
            return;
        }

        const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${palabra.toLowerCase()}`;

        $significado.text('Buscando significado...');
        $ejemplo.text('');
        $audio.text('');

        $.get(url)
            .done(function (data) {

                const entrada = data[0];

                const meaning = entrada.meanings[0];
                const def = meaning.definitions[0].definition || 'Sin definición disponible.';
                $significado.text(def);

                let ejemplo = meaning.definitions[0].example;
                if (!ejemplo) {
                    for (let m of entrada.meanings) {
                        for (let d of m.definitions) {
                            if (d.example) {
                                ejemplo = d.example;
                                break;
                            }
                        }
                        if (ejemplo) break;
                    }
                }
                $ejemplo.text(ejemplo || 'No hay ejemplos de uso disponibles.');

                $audio.empty();
                let audioUrl = '';

                if (Array.isArray(entrada.phonetics)) {
                    for (let p of entrada.phonetics) {
                        if (p.audio) {
                            audioUrl = p.audio;
                            break;
                        }
                    }
                }

                if (audioUrl) {
                    const $player = $('<audio>', {
                        controls: true,
                        src: audioUrl
                    });
                    $audio.append($player);
                } else {
                    $audio.text('Sin audio disponible para esta palabra.');
                }
            })
            .fail(function () {
                $significado.text('Palabra no encontrada en el diccionario.');
                $ejemplo.text('');
                $audio.text('');
            });
    });

});
