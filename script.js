(function () {
    'use strict'
    
    const form = document.getElementById('subscriptionForm');
    const formContent = document.getElementById('subscriptionFormContent');
    const successMessage = document.getElementById('successMessage');

    if (!form) return;
    
    form.addEventListener('submit', function (event) {
        
        event.preventDefault(); 
        event.stopPropagation();
        
        if (form.checkValidity()) {
            
            formContent.classList.add('d-none'); 
            
            successMessage.classList.remove('d-none');
            
        } 
        
        form.classList.add('was-validated');
        
    }, false);
    
})()