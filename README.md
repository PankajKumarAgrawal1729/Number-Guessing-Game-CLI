# [Number Guessing Game CLI](https://roadmap.sh/projects/number-guessing-game) 🎯

A fun and interactive command-line number guessing game built with Node.js. Test your luck and intuition by guessing a randomly generated number between 1 and 100!

## 🎮 How to Play

1. The game generates a random number between 1 and 100
2. Choose your difficulty level:
   - **Easy**: 10 attempts to guess the number
   - **Medium**: 5 attempts to guess the number  
   - **Hard**: 3 attempts to guess the number
3. Enter your guesses and receive hints:
   - "The number is less than X" if your guess is too high
   - "The number is greater than X" if your guess is too low
4. Win by guessing the correct number within your allowed attempts!
5. Track your best scores across different difficulty levels

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd "Number Guessing Game CLI"
   ```

### Running the Game

```bash
node playarea.js
```

## 🎯 Features

- **Three Difficulty Levels**: Choose from Easy, Medium, or Hard modes
- **Input Validation**: Handles invalid inputs gracefully with helpful error messages
- **Score Tracking**: Keeps track of your best performance for each difficulty level
- **Time Tracking**: Shows how long it took you to complete the game
- **Play Again Option**: Continue playing multiple rounds without restarting
- **Colorful Interface**: Uses emojis and clear formatting for better user experience

## 🎪 Game Flow

```
Welcome to the Number Guessing Game!
I'm thinking of a number between 1 and 100.
Please select the difficulty level:
1. Easy (10 chances)
2. Medium (5 chances)  
3. Hard (3 chances)
Enter your choice: 2

Great! You have selected the Medium difficulty level. That means you have 5 chances to guess the correct number.

Let's start the game!
Enter your guess: 50
Incorrect! The number is greater than 50.
Enter your guess: 75
Incorrect! The number is less than 75.
Enter your guess: 63
🎉 Congratulations! You guessed the correct number in 3 attempts.
⏱ You took 15.2 seconds to finish the game.

Do you want to play again.
0. No
1. Yes
Enter choice: 0

Your Score is: 
  Options ::  Best Score
  Medium :: 3

👋 Thanks for playing!
```

## 🛠️ Code Structure

- **`playarea.js`**: Main game file containing all the game logic
- **Constants**:
  - `LEVEL`: Maps difficulty numbers to names
  - `ATTEMPTS`: Maps difficulty levels to number of allowed attempts
- **Functions**:
  - `GuessingGame()`: Core game logic for a single round
  - `main()`: Main game loop handling multiple rounds and score tracking

## 🎭 Error Handling

The game includes robust error handling for:
- Invalid difficulty level selection
- Invalid number guesses (non-numeric, out of range)
- Invalid play-again choices
- Unexpected input scenarios

## 🏆 Scoring System

- Your best score (fewest attempts) is saved for each difficulty level
- Scores persist across multiple games in the same session
- Lower scores (fewer attempts) are better!

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements:
- Additional difficulty levels
- High score persistence across sessions
- Multiplayer functionality
- Enhanced UI/UX

## 🎉 Have Fun!

Enjoy testing your guessing skills and see how quickly you can master each difficulty level!