#!/usr/bin/env node

const chalk = require('chalk');

// Define colors and styles - OMNIWERX brand colors
const primary = chalk.hex('#d70923'); // Primary red for brackets and accents
const secondary = chalk.hex('#c8041c'); // Secondary red for brackets
const accent = chalk.hex('#fef7f8'); // Body text emphasis for URLs
const subtle = chalk.hex('#dbd5d6'); // Body text for dividers
const highlight = chalk.hex('#fef7f8').bold; // Emphasized text for name
const borderColor = chalk.hex('#7d7879'); // Light gray for card borders
const dividerColor = chalk.hex('#403b3b'); // Darker gray for dividers

// Card dimensions - fixed width for better alignment
const width = 54;

// Create borders with exact width
const topBorder = borderColor('╭' + '─'.repeat(width) + '╮');
const bottomBorder = borderColor('╰' + '─'.repeat(width) + '╯');

// Function to create a line with perfectly aligned borders
const createLine = (text) => {
  // Strip ANSI codes for accurate length calculation
  const cleanText = text.replace(/\u001b\[\d+(;\d+)*m/g, '');
  const padding = width - cleanText.length;
  return borderColor('│') + text + ' '.repeat(padding) + borderColor('│');
};

// Empty line and divider
const emptyLine = createLine(' '.repeat(width));
const divider = createLine(' ' + dividerColor('━'.repeat(width - 2)) + ' ');

// Build the card with precise spacing
const card = [
  '',
  topBorder,
  emptyLine,
  createLine(
    ' ' +
      secondary('{') +
      highlight('OMNIWERX') +
      secondary('}') +
      ' ' +
      primary('</') +
      accent('omniwerx.io') +
      primary('>'),
  ),
  divider,
  emptyLine,
  createLine(
    ' ' +
      secondary(' ') +
      '  ' +
      accent('Services') +
      ' :: ' +
      subtle('Full-stack consulting & development'),
  ),
  createLine(
    ' ' +
      primary(' ') +
      '  ' +
      accent('Email   ') +
      ' :: ' +
      chalk.hex('#d70923').underline('info@omniwerx.io'),
  ),
  createLine(
    ' ' +
      secondary(' ') +
      '  ' +
      accent('Web     ') +
      ' :: ' +
      chalk.hex('#d70923').underline('https://omniwerx.io'),
  ),
  createLine(
    ' ' +
      secondary(' ') +
      '  ' +
      accent('GitHub  ') +
      ' :: ' +
      chalk.hex('#d70923').underline('https://github.com/omniwerx'),
  ),
  emptyLine,
  divider,
  createLine(
    ' ' +
      subtle('>') +
      ' ' +
      subtle('Run') +
      ' ' +
      secondary('npx') +
      ' ' +
      highlight('omniwerx') +
      ' ' +
      subtle('anytime to see this card'),
  ),
  emptyLine,
  bottomBorder,
  '',
].join('\n');

console.log(card);
