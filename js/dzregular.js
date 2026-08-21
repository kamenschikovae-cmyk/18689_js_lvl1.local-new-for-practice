console.log("Скрипт подгрузился к странице");

document.addEventListener('DOMContentLoaded', function() {
    
const form = document.getElementById('registerForm'); //Объявить всё что можно

const lastNameInput = document.getElementById('lastName');

const firstNameInput = document.getElementById('firstName');

const birthdateInput = document.getElementById('birthdate');

const emailInput = document.getElementById('email');

const lastNameError = document.getElementById('lastNameError');

const firstNameError = document.getElementById('firstNameError');

const birthdateError = document.getElementById('birthdateError');

const emailError = document.getElementById('emailError');

const formSuccess = document.getElementById('formSuccess');


const dateRegex = /^(?:(0[1-9]|[12][0-9]|3[01])-(0[13-9]|1[0-2])-\d{4}|(0[1-9]|[12][0-9]|30)-(0[469]|11)-\d{4}|(0[1-9]|1[0-9]|2[0-8])-02-\d{4})$/; 
/*Cтрока — дата в формате ДД-ММ-ГГГГ (день-месяц-год)
^ и $ - эти специальные символы указывают что строка должна точно соответствовать выражению
Через | вертикальную строку месяцы можно разбить на несколько вариантов, в зависимости от длительности
Месяцы с 31 днём (январь, март, май, июль, август, октябрь, декабрь 7 месяцев)
(0[1-9]|[12][0-9]|3[01])-(0[13-9]|1[0-2])-\d{4}
День: 0[1-9] (01–09) или [12][0-9] (10–29) или 3[01] (30–31).
Месяц: 0[13-9] (01, 03–09) или 1[0-2] (10–12). Месяцы кроме 02, 04, 06, 09, 11.
Год: \d{4} —  4 значения для года.
Месяцы с 30 днями (апрель, июнь, сентябрь, ноябрь)
(0[1-9]|[12][0-9]|30)-(0[469]|11)-\d{4}
День: до 30.   Месяц: 0[469] (04, 06, 09) или 11 (ноябрь). 
Февраль ( 28 дней) Для учета високосных придется рассчитать года (??)
(0[1-9]|1[0-9]|2[0-8])-02-\d{4}
День: от 01 до 28.
Месяц: строго 02.
если месяц такой-то, то день должен быть таким-то */

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
function parseDate(dateStr) {
    const parts = dateStr.split('-');
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;/* В объекте Date в JavaScript месяцы индексируются с нуля.Январь = 0, Февраль = 1,Декабрь = 11*/
    const year = parseInt(parts[2], 10);
    return new Date(year, month, day);
}

function validateForm(event) {
    event.preventDefault();

    lastNameError.textContent = ''; //Сброс сообщений
    firstNameError.textContent = '';
    birthdateError.textContent = '';
    emailError.textContent = '';
    formSuccess.textContent = '';

    let isValid = true;

    const lastName = lastNameInput.value.trim(); //Lastname фамилия, наверно можно объединить и в одно поле с именем
    if (lastName === '') {
        lastNameError.textContent = 'Заполните фамилию';
        isValid = false;
        console.log (lastNameError.textContent);

    }

    const firstName = firstNameInput.value.trim(); // Имя Firstname
    
    if (firstName === '') {
        firstNameError.textContent = 'Заполните имя';
        isValid = false;
        console.log (firstNameError.textContent);
    }

    const birthdate = birthdateInput.value.trim();
    
    if (birthdate === '') {
        birthdateError.textContent = 'Укажите дату рождения';
        isValid = false;
        console.log (birthdateError.textContent);

    } else if (!dateRegex.test(birthdate)) {
        birthdateError.textContent = 'Введите дату в формате ДД-ММ-ГГГГ';
        isValid = false;
        console.log (birthdateError.textContent);

    } else {
        
        const birthDateObj = parseDate(birthdate);
        const today = new Date();
        today.setHours(0, 0, 0, 0);


        if (birthDateObj >= today) {         // если человек указывает текущую дату или завтра
            birthdateError.textContent = 'Вы вряд ли ли родились сегодня или прибыли из будущего!';
            isValid = false;
            console.log (birthdateError.textContent);
        }

        let age = today.getFullYear() - birthDateObj.getFullYear();
        const monthDiff = today.getMonth() - birthDateObj.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDateObj.getDate())) {
            age--;
        }
        if (age < 14) {
            birthdateError.textContent = 'Для регистрации вы должны быть не младше 14 лет';
            isValid = false;
            console.log (birthdateError.textContent);
        }
    }

    const email = emailInput.value.trim(); //Электронная почта - если речь идет о форме регистрации то 
    if (email === '') {
        emailError.textContent = 'Email обязателен.';
        isValid = false;
        console.log (emailError.textContent);
    } else if (!emailRegex.test(email)) {
        emailError.textContent = 'Проверьте корректность указанного email';
        isValid = false;
        console.log (emailError.textContent);
    
    }

    //
    if (isValid) {
        formSuccess.textContent = 'Спасибо за регистрацию, ожидайте ссылку для подтверждения на указанный емейл';
        /* form.submit(); */
        console.log (formSuccess.textContent);
    } else {
        
        const firstErrorField = document.querySelector('.error-message:not(:empty)');
        if (firstErrorField) {
            firstErrorField.parentElement.querySelector('input').focus();
        }
    }
}


form.addEventListener('submit', validateForm); // обработчик

}); 