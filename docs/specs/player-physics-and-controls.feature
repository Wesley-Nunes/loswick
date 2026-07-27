Feature: Player Physics and Controls
  As a gamer
  I want to move left/right with arrow keys and jump with gravity
  So that I can explore the 2D platform environment

  Background:
    Given the game is running on a Canvas 2D
    And the player is at a starting position with ground at y = groundY
    And the player's initial velocity (vx, vy) is (0, 0)
    And the player is on the ground

  Scenario: Horizontal movement with arrow keys
    When the player presses and holds the right arrow key
    Then the moveRight flag is set to true
    And each frame the horizontal velocity vx is set to +3
    And the player's x position increases by vx each frame
    When the player releases the right arrow key
    Then the moveRight flag is set to false
    And the horizontal velocity vx returns to 0 (or no horizontal acceleration)

    When the player presses and holds the left arrow key
    Then the moveLeft flag is set to true
    And each frame the horizontal velocity vx is set to -3
    And the player's x position decreases by vx each frame

  Scenario: Gravity applies continuously
    When the game updates each frame
    Then the vertical velocity vy is increased by gravity (e.g., +0.5)
    And the player's y position increases by vy each frame
    And the player falls downward

  Scenario: Ground collision stops falling and resets jump
    Given the player is falling (vy > 0)
    When the player's y + height reaches or exceeds groundY
    Then the player's y is snapped to groundY - height
    And vy is set to 0
    And the player is considered on the ground
    And the player is allowed to jump again

  Scenario: Jumping from ground using the up arrow key
    Given the player is on the ground (vy == 0)
    When the player presses the up arrow key
    Then the jumpPressed flag is set to true
    And vy is set to -jumpForce (negative value)
    And the player moves upward
    And the player is no longer on the ground

  Scenario: Jumping is disabled while airborne
    Given the player is not on the ground (vy != 0)
    When the player presses the up arrow key
    Then the jumpPressed flag is set to true
    But no change to vy occurs (jump is ignored)
    And the player continues to follow gravity

  Scenario: Walking animation while moving horizontally
    When the player is moving left or right (moveLeft or moveRight is true)
    Then the sprite source or row index is switched to the "walk" animation
    And the sprite is flipped horizontally when moving left (using ctx.scale(-1,1) or negative width)
    And the sprite is not flipped when moving right
    When the player is stationary (neither moveLeft nor moveRight)
    Then the sprite reverts to the idle animation (or default)

  Scenario: Jump animation while airborne
    When the player is airborne (vy != 0, i.e., not on the ground)
    Then the sprite source or row index is switched to the "jump" animation
    And the jump animation continues to play (or a single jump frame is displayed) until the player lands
    When the player lands on the ground (vy == 0)
    Then the sprite reverts to the idle or walking animation based on horizontal movement
