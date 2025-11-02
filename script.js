$(document).ready(function() {
    function addItem() {
        const itemText = $('#itemInput').val().trim();

        if (itemText === '') {
            $('#errorMessage').addClass('show').fadeIn(300);

            setTimeout(function() {
                $('#errorMessage').fadeOut(300, function() {
                    $(this).removeClass('show');
                });
            }, 2000);

            return;
        }

        const listItem = $('<li></li>');
        const itemSpan = $('<span></span>').text(itemText);
        const deleteBtn = $('<button></button>')
            .addClass('delete-btn')
            .text('Delete')
            .on('click', function() {
                $(this).parent().fadeOut(400, function() {
                    $(this).remove();
                });
            });

        listItem.append(itemSpan);
        listItem.append(deleteBtn);

        $('#itemList').append(listItem);

        $('#itemInput').val('');

        $('#itemInput').focus();
    }

    $('#addButton').on('click', addItem);

    $('#itemInput').on('keypress', function(e) {
        if (e.which === 13) {
            addItem();
        }
    });

    $('#itemInput').focus();
});
