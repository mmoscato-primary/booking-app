$(document).ready(function() {  
  $('.multiselect').multiselect();
  $('.datepicker').datepicker();  
  $('#get_availability').hide();
});

function evaluateButton() {

  //recupera el valor de la opción seleccionada
  var valorSeleccionado = $('#accomodation_query').val();

  if(valorSeleccionado != ""){
	$('#get_availability').show();
  }
  else {
	  $('#get_availability').hide();
  }

}