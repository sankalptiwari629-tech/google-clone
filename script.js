// Small script to enhance local behavior
document.getElementById('searchForm').addEventListener('submit', function(e){
  // allow normal submit to Google in a new tab
});

// optional: handle Enter explicitly on mobile input
document.getElementById('q').addEventListener('keydown', function(e){
  if(e.key === 'Enter'){
    // default form submit will trigger
  }
});

// mic button placeholder
document.getElementById('mic').addEventListener('click', function(){
  alert('Voice search placeholder — not implemented');
});
