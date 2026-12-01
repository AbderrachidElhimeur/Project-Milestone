// Change the cooking tip each time the visitor clicks the button.
const cookingTip = document.getElementById('cooking-tip');
const tipButton = document.getElementById('next-tip');
const cookingTips = [
  cookingTip.textContent,
  'Cook the chicken slowly for a more tender texture.',
  'Serve with fresh Moroccan bread to enjoy the sauce.'
];
let tipIndex = 0;

tipButton.addEventListener('click', () => {
  tipIndex = (tipIndex + 1) % cookingTips.length;
  cookingTip.textContent = cookingTips[tipIndex];
});

// Update the ingredient and instruction text size as the slider moves.
const sizeSlider = document.getElementById('recipe-size');
const sizeValue = document.getElementById('recipe-size-value');
const recipeSections = [
  document.getElementById('recipe-ingredients'),
  document.getElementById('recipe-instructions'),
  document.getElementById('recipe-tip')
];

function updateTextSize() {
  const size = sizeSlider.value + 'px';
  recipeSections.forEach(section => {
    section.style.fontSize = size;
  });
  sizeValue.textContent = sizeSlider.value + ' px';
}

sizeSlider.addEventListener('input', updateTextSize);
updateTextSize();

// Create shopping list items and give each one a remove button.
const shoppingForm = document.getElementById('shopping-form');
const shoppingInput = document.getElementById('shopping-input');
const shoppingList = document.getElementById('shopping-list');
const shoppingStatus = document.getElementById('shopping-status');

function addIngredient(ingredient) {
  const listItem = document.createElement('li');
  const ingredientText = document.createElement('span');
  ingredientText.textContent = ingredient;
  const removeButton = document.createElement('button');
  removeButton.type = 'button';
  removeButton.className = 'button-link';
  removeButton.textContent = 'Remove';
  removeButton.setAttribute('aria-label', 'Remove ' + ingredient);

  removeButton.addEventListener('click', () => {
    listItem.remove();
    shoppingStatus.textContent = ingredient + ' removed.';
    shoppingInput.focus();
  });

  listItem.appendChild(ingredientText);
  listItem.appendChild(removeButton);
  shoppingList.appendChild(listItem);
}

shoppingForm.addEventListener('submit', event => {
  event.preventDefault();
  const ingredient = shoppingInput.value.trim();
  if (!ingredient) {
    shoppingStatus.textContent = 'Please enter an ingredient.';
    shoppingInput.focus();
    return;
  }
  addIngredient(ingredient);
  shoppingStatus.textContent = ingredient + ' added.';
  shoppingInput.value = '';
  shoppingInput.focus();
});

// Start with a few ingredients from the recipe.
['Chicken', 'Green olives', 'Preserved lemon'].forEach(addIngredient);
