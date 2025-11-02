$('#imageModal').on('show.bs.modal', function (event) {
  var button = $(event.relatedTarget) // Button that triggered the modal
  var imgSrc = button.data('img-src') // Extract info from data-* attributes
  var modal = $(this)
  modal.find('.modal-body #modalImage').attr('src', imgSrc)
})
