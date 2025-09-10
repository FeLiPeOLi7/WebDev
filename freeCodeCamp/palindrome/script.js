const checkBtn = document.getElementById("check-btn")
const textInput = document.getElementById("text-input")
const result = document.getElementById("result")

function checkPalindrome(input){
  let input_formatado = input.toLowerCase().replace(/[^a-zA-Z0-9]/g, '');
  let right = input_formatado.length-1;
  let left = 0;

  /*
  Compara o final e o início de forma simultânea até encontrar um caracter que é diferente (return false), caso não encontre (return true)
  */
  while(left <= right){
    if(input_formatado[left] != input_formatado[right]){
      return false;
    }
    left++;
    right--;
  }

  return true;
}

textInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault(); // evita que recarregue a página
    checkBtn.click();
  }
});

checkBtn.addEventListener('click', (e) =>{
  e.preventDefault()// evita que recarregue a página
  const txtValue = textInput.value

  if(!txtValue){//Se estiver vazio 
    alert('Please input a value');
    return;
  }

  result.textContent = checkPalindrome(txtValue) ? `${txtValue} is a palindrome` : `${txtValue} is not a palindrome`;
  console.log(result.textContent);
  textInput.value = '';//Limpa o input do texto
})