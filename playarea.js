const readline = require("readline/promises");

const LEVEL = {
  1: "Easy",
  2: "Medium",
  3: "Hard",
};

const ATTEMPTS = {
  1: 10,
  2: 5,
  3: 3,
};

async function guessingGame(rl) {
  console.log(`Welcome to the Number Guessing Game!
I'm thinking of a number between 1 and 100.
Please select the difficulty level:
1. Easy (10 chances)
2. Medium (5 chances)
3. Hard (3 chances)`);

  try {
    const randomNumber = Math.floor(Math.random() * 100) + 1;
    const choice = Number(await rl.question("Enter your choice: "));
    if (choice < 1 || choice > 3 || isNaN(choice)) {
      throw new Error("Choice should be 1, 2 or 3");
    }
    let chances = ATTEMPTS[choice];
    let attempts = 1;
    let win = false;
    console.log(
      `Great! You have selected the ${LEVEL[choice]} difficulty level. That means you have ${chances} chances to guess the correct number.`
    );

    console.log(`Let's start the game!`);
    const startTime = Date.now();
    while (chances > 0 && !win) {
      let guess = Number(await rl.question("Enter your guess: "));
      if (isNaN(guess) || guess <= 0 || guess > 100) {
        throw new Error(`Please guess only between 1 to 100.`);
      }
      if (guess === randomNumber) {
        console.log(
          `🎉 Congratulations! You guessed the correct number in ${attempts} attempts.`
        );
        win = true;
      } else if (guess > randomNumber) {
        console.log(`Incorrect! The number is less than ${guess}.`);
      } else {
        console.log(`Incorrect! The number is greater than ${guess}.`);
      }
      if (!win) {
        chances--;
        attempts++;
      }
    }
    const totalTime = (Date.now() - startTime) / 1000; // seconds
    console.log(`⏱ You took ${totalTime} seconds to finish the game.`);
    if (!win) {
      console.log(`❌ Sorry! You're out of chances.`);
      console.log(`The correct number was: ${randomNumber}`);
      return [];
    } else {
      return [LEVEL[choice], attempts];
    }
  } catch (error) {
    console.log(error.message);
    return [];
  }
}

async function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  try {
    const scoreTracker = {};
    let wantToPlay = true;
    while (wantToPlay) {
      const gameResult = await guessingGame(rl);
      if (gameResult.length > 0) {
        const [level, attempts] = gameResult;
        scoreTracker[level] = level in scoreTracker
          ? Math.min(attempts, scoreTracker[level])
          : attempts;
      }
      const again = Number(
        await rl.question(
          "Do you want to play again?\n0. No\n1. Yes\nEnter choice: "
        )
      );
      if (isNaN(again) || again < 0 || again > 1) {
        throw new Error("Please enter 0 or 1 only");
      }
      wantToPlay = again === 1;
    }
    if (Object.keys(scoreTracker).length > 0) {
      console.log(`\n🏆 Your Best Scores:`);
      Object.entries(scoreTracker).forEach(([level, score]) => {
        console.log(`   ${level}: ${score} attempts`);
      });
    } else {
      console.log(`\n📊 No completed games to show scores.`);
    }
    console.log("\n👋 Thanks for playing!");
  } catch (error) {
    console.log(error.message);
  } finally {
    rl.close();
  }
}

main();
