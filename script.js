// Czekamy aż cała strona się załaduje, żeby nie było błędów z brakiem elementów
document.addEventListener("DOMContentLoaded", function() {

    // ==========================================
    // SKRYPT 1: Dynamiczne ciekawostki (Główna)
    // ==========================================
    const triviaBtn = document.getElementById('trivia-btn');
    const triviaContent = document.getElementById('trivia-content');

    // Sprawdzam czy przycisk istnieje (bo skrypt jest podpięty na każdej podstronie)
    if (triviaBtn && triviaContent) {
        triviaBtn.addEventListener('click', function() {
            // Jak ukryte to pokazujemy i zmieniamy tekst na przycisku
            if (triviaContent.style.display === 'none' || triviaContent.style.display === '') {
                triviaContent.style.display = 'block';
                triviaBtn.textContent = 'Ukryj ciekawostki';
            } else {
                triviaContent.style.display = 'none';
                triviaBtn.textContent = 'Pokaż ciekawostki';
            }
        });
    }

    // ==========================================
    // SKRYPT 2: Slider ze zdjęciami (Galeria)
    // ==========================================
    let slideIndex = 1;
    const slides = document.getElementsByClassName("slide");
    
    // Uruchamiam tylko na stronie ze zdjęciami
    if (slides.length > 0) {
        showSlides(slideIndex);

        // Funkcja do przełączania strzałkami (podpięta w HTML)
        window.changeSlide = function(n) {
            showSlides(slideIndex += n);
        };

        function showSlides(n) {
            // Jak dojdziemy do końca, to wracamy do pierwszego
            if (n > slides.length) { slideIndex = 1 }
            if (n < 1) { slideIndex = slides.length }
            
            // Najpierw chowam wszystkie fotki
            for (let i = 0; i < slides.length; i++) {
                slides[i].style.display = "none";
            }
            
            // I odpalam tylko tą aktualną
            slides[slideIndex - 1].style.display = "block";
        }
    }

    // ==========================================
    // SKRYPT 3: Quiz z podświetlaniem odpowiedzi
    // ==========================================
    const submitQuizBtn = document.getElementById('submit-quiz');
    const resultDiv = document.getElementById('quiz-result');

    if (submitQuizBtn && resultDiv) {
        submitQuizBtn.addEventListener('click', function() {
            let score = 0;
            
            // Klucz poprawnych odpowiedzi (pytanie: poprawna opcja)
            const correctAnswers = {
                q1: 'a', // Honsiu
                q2: 'c', // Akihabara
                q3: 'b', // Shibuya
                q4: 'a', // Tokyo Skytree
                q5: 'b'  // Matcha
            };

            // Pętla przechodząca przez 5 pytań, żeby nie kopiować kodu 5 razy
            for (let i = 1; i <= 5; i++) {
                let qName = 'q' + i;
                // Pobieramy zaznaczoną odpowiedź dla danego pytania
                let selected = document.querySelector(`input[name="${qName}"]:checked`);
                let questionDiv = document.getElementById(`question${i}`);

                // Jeśli użytkownik coś zaznaczył
                if (selected) {
                    if (selected.value === correctAnswers[qName]) {
                        score++; // Punkt dodany
                        questionDiv.style.backgroundColor = '#d4edda'; // Zielone tło
                        questionDiv.style.borderLeft = '5px solid #28a745';
                    } else {
                        questionDiv.style.backgroundColor = '#f8d7da'; // Czerwone tło (błąd)
                        questionDiv.style.borderLeft = '5px solid #dc3545';
                    }
                } else {
                    // Jak nic nie zaznaczył, to z automatu traktujemy jako błąd
                    questionDiv.style.backgroundColor = '#f8d7da';
                    questionDiv.style.borderLeft = '5px solid #dc3545';
                }
            }

            // Wypisujemy wynik na dole strony
            resultDiv.textContent = `Udało Ci się zdobyć: ${score} / 5 punktów!`;
        });
    }
});