Feature: Player Character Rendering
  As a player
  I want the player character to appear on screen when the level loads
  So that I know the game has started

  Background:
    Given the game level has finished loading
    And the 2D canvas rendering context is available

  Scenario: Player spawns on level start
    When the game loop begins
    Then a Player object shall be initialized with the following properties:
      | Property      | Expected value          |
      | x             | (valid number)          |
      | y             | (valid number)          |
      | width         | (valid number > 0)      |
      | height        | (valid number > 0)      |
      | currentState  | "idle"                  |
    And the Player's sprite shall be rendered at (x, y) using ctx.drawImage()
    And the rendered image shall be the first frame of the idle sprite sheet

  Scenario: Idle animation loops continuously
    Given the Player is in the "idle" state on screen
    When the requestAnimationFrame loop executes
    Then a frame-counter shall increment each iteration
    And when the frame-counter reaches a threshold of 4 frames
    Then the frame shall cycle back to the first frame of the idle sequence
    And the Player's sprite shall update to reflect the new frame
    And the animation shall loop indefinitely
