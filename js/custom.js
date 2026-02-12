(function ($) {

  "use strict";

    // PRE LOADER
    $(window).load(function(){
      $('.preloader').fadeOut(1000); // set duration in brackets    
    });


    //Navigation Section
    $('.navbar-collapse a').on('click',function(){
      $(".navbar-collapse").collapse('hide');
    });


    // Owl Carousel
    $('.owl-carousel').owlCarousel({
      animateOut: 'fadeOut',
      items:1,
      loop:true,
      autoplay:true,
    })


    // PARALLAX EFFECT
    $.stellar();  


    // SMOOTHSCROLL
    $(function() {
      $('.navbar-default a, #home a, footer a').on('click', function(event) {
        var $anchor = $(this);
          $('html, body').stop().animate({
            scrollTop: $($anchor.attr('href')).offset().top - 49
          }, 1000);
            event.preventDefault();
      });
    });  


    // WOW ANIMATION
    new WOW({ mobile: false }).init();


    // GOOGLE FORMS INTEGRATION
    const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSeftRwNKEBPBz1XPFhfMoLBp8WAd9EWd62ZW1qcJCKtpvDFzw/formResponse';
    
    // Set date input min and max attributes
    function setDateConstraints() {
      var today = new Date();
      var maxDate = new Date(today);
      maxDate.setDate(maxDate.getDate() + 30);
      
      var todayStr = today.toISOString().split('T')[0];
      var maxDateStr = maxDate.toISOString().split('T')[0];
      
      $('#appointment-date').attr('min', todayStr).attr('max', maxDateStr);
    }
    
    // Email validation
    function isValidEmail(email) {
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    }
    
    // Phone validation
    function isValidPhone(phone) {
      var phoneRegex = /^[0-9\-\+\s\(\)]{10,}$/;
      return phoneRegex.test(phone.trim());
    }
    
    // Date validation
    function isValidDate(dateString) {
      var selectedDate = new Date(dateString);
      var today = new Date();
      today.setHours(0, 0, 0, 0);
      
      var maxDate = new Date(today);
      maxDate.setDate(maxDate.getDate() + 30);
      
      return selectedDate >= today && selectedDate <= maxDate;
    }
    
    // Check if all mandatory fields are valid
    function validateAllFields() {
      var name = $('#name').val().trim();
      var email = $('#email').val().trim();
      var phone = $('#phone').val().trim();
      var department = $('#department').val();
      var date = $('#appointment-date').val();
      
      var isNameValid = name.length > 0;
      var isEmailValid = isValidEmail(email);
      var isPhoneValid = isValidPhone(phone);
      var isDepartmentValid = department && department !== '' && department !== '-- Select Department --';
      var isDateValid = date && isValidDate(date);
      
      return isNameValid && isEmailValid && isPhoneValid && isDepartmentValid && isDateValid;
    }
    
    // Update submit button state
    function updateSubmitButtonState() {
      var isValid = validateAllFields();
      if (isValid) {
        $('#cf-submit').prop('disabled', false).css({'opacity': '1', 'cursor': 'pointer'});
      } else {
        $('#cf-submit').prop('disabled', true).css({'opacity': '0.6', 'cursor': 'not-allowed'});
      }
    }
    
    // Show/hide error messages for individual fields
    function validateField(fieldId) {
      var $field = $('#' + fieldId);
      var $errorMsg = $field.next('.error-message');
      var value = $field.val().trim();
      var isValid = true;
      
      if (fieldId === 'name') {
        isValid = value.length > 0;
      } else if (fieldId === 'email') {
        isValid = isValidEmail(value);
      } else if (fieldId === 'phone') {
        isValid = isValidPhone(value);
      } else if (fieldId === 'appointment-date') {
        isValid = value && isValidDate(value);
      } else if (fieldId === 'department') {
        isValid = value && value !== '-- Select Department --';
      }
      
      if (isValid) {
        $errorMsg.hide();
      } else {
        $errorMsg.show();
      }
      
      updateSubmitButtonState();
    }
    
    // Initialize date constraints on page load
    $(document).ready(function() {
      setDateConstraints();
      updateSubmitButtonState();
      
      // Listen to changes on mandatory fields
      $('#name, #email, #phone, #appointment-date, #department').on('blur change input', function() {
        validateField($(this).attr('id'));
      });
    });
    
    $('#appointment-form').on('submit', function(e) {
      e.preventDefault();
      
      // Final validation before submission
      if (!validateAllFields()) {
        alert('Please fill all mandatory fields correctly');
        return;
      }
      
      var name = $('#name').val().trim();
      var email = $('#email').val().trim();
      var phone = $('#phone').val().trim();
      var department = $('#department').val();
      var date = $('#appointment-date').val();
      var message = $('#message').val().trim();
      
      var dateParts = date.split('-');
      var year = dateParts[0];
      var month = dateParts[1];
      var day = dateParts[2];
      
      // Create URL encoded data for Google Form submission
      var data = new URLSearchParams();
      data.append('entry.2092238618', name);          // Name
      data.append('entry.1556369182', email);         // Email
      data.append('entry.479301265', phone);          // Phone
      data.append('entry.1774149058', department);    // Department
      data.append('entry.663911786_year', year);      // Date - Year
      data.append('entry.663911786_month', month);    // Date - Month
      data.append('entry.663911786_day', day);        // Date - Day
      data.append('entry.2109138769', message);
      
      // Submit to Google Form
      fetch(GOOGLE_FORM_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: data
      }).then(function() {
        alert('Appointment submitted successfully!');
        document.getElementById('appointment-form').reset();
        updateSubmitButtonState();
      }).catch(function(error) {
        alert('Appointment submitted! (Note: ' + error + ')');
        document.getElementById('appointment-form').reset();
        updateSubmitButtonState();
      });
    });

})(jQuery);
