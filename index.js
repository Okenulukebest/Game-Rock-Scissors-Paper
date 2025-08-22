const choices = ['rock', 'paper', 'scissors'];

function playGame(userChoice) {
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];
    let result = "";

    if (userChoice === computerChoice) {
        result = "It's a tie!";
    } else if (
        (userChoice === 'rock' && computerChoice === 'scissors') ||
        (userChoice === 'paper' && computerChoice === 'rock') ||
        (userChoice === 'scissors' && computerChoice === 'paper')
    ) {
        result = "🎉 You win!";
    } else {
        result = "😢 You lose!";
    }

    document.getElementById("results").innerHTML = `
        <p><strong>You chose:</strong> ${userChoice}</p>
        <p><strong>Computer chose:</strong> ${computerChoice}</p>
        <p><strong>Result:</strong> ${result}</p>
    `;
}