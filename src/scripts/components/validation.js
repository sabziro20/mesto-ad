function showInputError(form, input, settings, errorMessage){
    const errorSpan = form.querySelector(`#${input.id}-error`);
    input.classList.add(settings.inputErrorClass);
    errorSpan.textContent = errorMessage;
    errorSpan.classList.add(settings.errorClass);
};

function hideInputError(form, input, settings){
    const errorSpan = form.querySelector(`#${input.id}-error`);
    input.classList.remove(settings.inputErrorClass);
    errorSpan.classList.remove(settings.errorClass);
    errorSpan.textContent = "";
};

function checkInputValidity(form, input, settings){
    if (input.validity.patternMismatch) {
        input.setCustomValidity(input.dataset.errorMessage);
    } else {
        input.setCustomValidity("")
    }
    if (!input.validity.valid){
        showInputError(form, input, settings, input.validationMessage)
    } else {
        hideInputError(form, input, settings)
    }
};

function hasInvalidInput(inputList){
    return inputList.some((input) => !input.validity.valid);
};

function disableSubmitButton(btn, settings){
    btn.disabled = true;
    btn.classList.add(settings.inactiveButtonClass);
};

function enableSubmitButton(btn, settings){
    btn.disabled = false;
    btn.classList.remove(settings.inactiveButtonClass);
};

function toggleButtonState(inputList, btn, settings){
    if (hasInvalidInput(inputList)){
        disableSubmitButton(btn, settings);
    } else {enableSubmitButton(btn, settings)}
};

function setEventListeners(form, settings){
    const inputList = Array.from(form.querySelectorAll(settings.inputSelector));
    const btn = form.querySelector(settings.submitButtonSelector);
    toggleButtonState(inputList, btn, settings);

    inputList.forEach((input) => {
        input.addEventListener("input", () => {
            checkInputValidity(form, input, settings);
            toggleButtonState(inputList, btn, settings);
        });
    });
};

export function clearValidation(form, settings){
    const inputList = Array.from(form.querySelectorAll(settings.inputSelector));
    const btn = form.querySelector(settings.submitButtonSelector);

    inputList.forEach((input) => {
        hideInputError(form, input, settings);
        input.setCustomValidity("");
    });

    disableSubmitButton(btn, settings);
};

export function enableValidation(settings){
    const formList = Array.from(document.querySelectorAll(settings.formSelector));
    formList.forEach((form) => {
        setEventListeners(form, settings);
    });
};