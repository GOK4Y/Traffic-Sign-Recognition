$(document).ready(function () {
    $('.image-section').hide();
    $('.loader').hide();
    $('#result').hide();

    var dropZone = $('#drop-zone');
    var fileInput = $('#imageUpload');

    // Drag & Drop Efektleri
    dropZone.on('dragover', function(e) {
        e.preventDefault();
        e.stopPropagation();
        $(this).addClass('highlight');
    });

    dropZone.on('dragleave', function(e) {
        e.preventDefault();
        e.stopPropagation();
        $(this).removeClass('highlight');
    });

    dropZone.on('drop', function(e) {
        e.preventDefault();
        e.stopPropagation();
        $(this).removeClass('highlight');
        
        var files = e.originalEvent.dataTransfer.files;
        if(files.length > 0) {
            fileInput[0].files = files;
            readURL(fileInput[0]);
        }
    });

    // Tıklama Olayı
    dropZone.click(function() {
        fileInput.click();
    });

    fileInput.change(function () {
        readURL(this);
    });

    function readURL(input) {
        if (input.files && input.files[0]) {
            var reader = new FileReader();
            reader.onload = function (e) {
                $('#imagePreview').css('background-image', 'url(' + e.target.result + ')');
                $('.image-section').fadeIn(600);
                $('#result').hide();
            }
            reader.readAsDataURL(input.files[0]);
        }
    }

    $('#btn-predict').click(function () {
        var form_data = new FormData($('#upload-file')[0]);

        $(this).hide();
        $('.loader').fadeIn();
        $('#result').hide();

        $.ajax({
            type: 'POST',
            url: '/predict',
            data: form_data,
            contentType: false,
            cache: false,
            processData: false,
            async: true,
            success: function (data) {
                $('.loader').hide();
                $('#btn-predict').show();
                $('#result').fadeIn(600);
                $('#result-text').text(data);
            },
            error: function() {
                $('.loader').hide();
                $('#btn-predict').show();
                alert('Error processing the image.');
            }
        });
    });
});