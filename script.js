let currentProblem = {};

function generate() {
    let num1 = Math.floor(Math.random() * 10) + 1;
    let num2 = Math.floor(Math.random() * 10) + 1;
    let num3 = Math.floor(Math.random() * 10) + 1;
    let num4 = Math.floor(Math.random() * 10) + 1;
    let num5 = Math.floor(Math.random() * 10) + 1;
    let num6 = Math.floor(Math.random() * 10) + 1;

    let pairs = [
        [2, 1], [3, 1], [4, 1], [4, 2], [5, 1],
        [6, 1], [6, 2], [6, 3],
        [7, 1],
        [8, 1], [8, 2], [8, 4],
        [9, 1], [9, 3],
        [10, 1], [10, 2], [10, 5]
    ];

    let random = Math.floor(Math.random() * pairs.length);
    let num7 = pairs[random][0];
    let num8 = pairs[random][1];

    if (num3 <= num4) {
        let temp = num3;
        num3 = num4;
        num4 = temp;
    }

    currentProblem = { num1, num2, num3, num4, num5, num6, num7, num8 };

    document.getElementById("n1").textContent = num1;
    document.getElementById("n2").textContent = num2;
    document.getElementById("n3").textContent = num3;
    document.getElementById("n4").textContent = num4;
    document.getElementById("n5").textContent = num5;
    document.getElementById("n6").textContent = num6;
    document.getElementById("n7").textContent = num7;
    document.getElementById("n8").textContent = num8;

    ["answer1", "answer2", "answer3", "answer4"].forEach((id, i) => {
        const input = document.getElementById(id);
        input.value = "";
        input.disabled = false;
        input.classList.remove("is-correct", "is-wrong");

        const feedback = document.getElementById("feedback" + (i + 1));
        feedback.textContent = "";
        feedback.className = "feedback";
    });
}

document.getElementById("generate").addEventListener("click", generate);
document.getElementById("check").addEventListener("click", check);
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalOverlay").addEventListener("click", (e) => {
    if (e.target.id === "modalOverlay") closeModal();
});

function check() {
    let add = currentProblem.num1 + currentProblem.num2;
    let subtract = currentProblem.num3 - currentProblem.num4;
    let multiply = currentProblem.num5 * currentProblem.num6;
    let divide = currentProblem.num7 / currentProblem.num8;

    const fields = [
        { inputId: "answer1", feedbackId: "feedback1", correct: add },
        { inputId: "answer2", feedbackId: "feedback2", correct: subtract },
        { inputId: "answer3", feedbackId: "feedback3", correct: multiply },
        { inputId: "answer4", feedbackId: "feedback4", correct: divide }
    ];

    let allCorrect = true;
    let firstWrongInput = null;

    fields.forEach(({ inputId, feedbackId, correct }) => {
        const input = document.getElementById(inputId);
        const feedback = document.getElementById(feedbackId);

        // Already correct from a previous check — leave the answer in place.
        if (input.classList.contains("is-correct")) {
            return;
        }

        const userValue = parseFloat(input.value);

        if (userValue === correct) {
            input.classList.remove("is-wrong");
            input.classList.add("is-correct");
            input.disabled = true;
            feedback.textContent = "✓";
            feedback.className = "feedback correct";
        } else {
            allCorrect = false;
            input.classList.remove("is-correct");
            input.classList.add("is-wrong");
            input.value = "";
            feedback.textContent = "✗";
            feedback.className = "feedback wrong";
            if (!firstWrongInput) firstWrongInput = input;
        }
    });

    showModal(allCorrect);
    if (!allCorrect && firstWrongInput) firstWrongInput.focus();
}

function showModal(correct) {
    const overlay = document.getElementById("modalOverlay");
    const modal = document.getElementById("modal");
    const icon = document.getElementById("modalIcon");
    const title = document.getElementById("modalTitle");
    const message = document.getElementById("modalMessage");
    const closeBtn = document.getElementById("modalClose");

    modal.classList.remove("correct", "wrong");

    if (correct) {
        modal.classList.add("correct");
        icon.textContent = "🌟";
        title.textContent = "Correct!";
        message.textContent = "You solved every problem. Nice work!";
        closeBtn.textContent = "Keep Going";
        launchConfetti();
    } else {
        modal.classList.add("wrong");
        icon.textContent = "🤔";
        title.textContent = "Almost there!";
        message.textContent = "The correct ones are locked in green. Fix the red ones and check again!";
        closeBtn.textContent = "Try Again";
    }

    overlay.classList.add("show");
}

function closeModal() {
    document.getElementById("modalOverlay").classList.remove("show");
    document.getElementById("confettiField").innerHTML = "";
}

function launchConfetti() {
    const field = document.getElementById("confettiField");
    const colors = ["#FF7A6E", "#34C0AC", "#FFC24B", "#9B8CFF"];
    field.innerHTML = "";

    for (let i = 0; i < 40; i++) {
        const piece = document.createElement("div");
        piece.className = "confetti-piece";
        piece.style.left = Math.random() * 100 + "%";
        piece.style.background = colors[Math.floor(Math.random() * colors.length)];
        piece.style.animationDuration = (2 + Math.random() * 1.5) + "s";
        piece.style.animationDelay = (Math.random() * 0.4) + "s";
        field.appendChild(piece);
    }
}