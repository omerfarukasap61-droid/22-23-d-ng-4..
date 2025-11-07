document.addEventListener("DOMContentLoaded", () => {
    const quizContainer = document.getElementById("quiz-container");

    // quizData dizisi questions.js dosyasından geliyor
    if (quizData && quizData.length > 0) {
        quizData.forEach(q => {
            // Soru bloğu için div oluştur
            const questionBlock = document.createElement("div");
            questionBlock.className = "question-block";

            // Soru kategorisi
            const category = document.createElement("div");
            category.className = "question-category";
            category.textContent = q.category;
            questionBlock.appendChild(category);

            // Soru metni (ID ile birlikte)
            const questionText = document.createElement("p");
            questionText.className = "question-text";
            // HTML içeriğini doğrudan atayarak alıntıları (cite) koruyoruz
            questionText.innerHTML = `<strong>Soru ${q.id}:</strong> ${q.question}`;
            questionBlock.appendChild(questionText);

            // Seçenekler listesi
            const optionsList = document.createElement("ul");
            optionsList.className = "options-list";

            q.options.forEach(option => {
                const optionItem = document.createElement("li");
                optionItem.className = "option-item";
                // HTML içeriğini doğrudan atayarak alıntıları (cite) koruyoruz
                optionItem.innerHTML = option;
                optionsList.appendChild(optionItem);
            });

            questionBlock.appendChild(optionsList);
            quizContainer.appendChild(questionBlock);
        });
    } else {
        quizContainer.textContent = "Sınav verisi yüklenemedi.";
    }
});
