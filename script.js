document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('bogo-form');
    const optionBoxes = form.querySelectorAll('.option-box');
    const totalPriceEl = document.querySelector('.total-price');

    // Function to update the UI
    function updateSelection(selectedBox) {
        // Update total price
        const price = selectedBox.dataset.price;
        totalPriceEl.textContent = `Total : $${price} USD`;

        // Update selected visual state
        optionBoxes.forEach(box => {
            box.classList.remove('selected');
        });
        selectedBox.classList.add('selected');
    }

    // Add click listener to each option box
    optionBoxes.forEach(box => {
        box.addEventListener('click', () => {
            // Find the radio button inside and check it
            const radio = box.querySelector('input[type="radio"]');
            radio.checked = true;
            
            // Update UI
            updateSelection(box);
        });
    });

    // Initialize with the default checked item
    const defaultSelected = form.querySelector('input[type="radio"]:checked');
    if (defaultSelected) {
        updateSelection(defaultSelected.closest('.option-box'));
    }
});