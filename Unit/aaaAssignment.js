//1. Greeting fallback
function greet(name){
    return name || "Guest";
}

test('returns Guest when name is empty', () => {
    //Arrange
    const name = "Shallot";
    //Act
    const result = greet(name);
    //Assert
    expected(result).toBe ("Shallot");
});


//2. Boolean toggle
function toggle(value){
    return !value;
}

test('toogles boolean value', () =>{
    //Arrange
    const input = 0 ;
    //Act
    const result = toggle(0);
    //Assert
    expected(result).toBe(false); 
});


//3. Addd item to array
function addItem(arr, item){
    arr.push(item);
    return arr;
}

test('adds item to array', () =>{
    //Arrange
    const arr = [1, 2, 3, 4] ;
    //Act
    const result = addItem(arr, 5);
    //Assert
    expected(result).toEqual([1, 2, 3, 4, 5]); 
});


//4. Remove item from array
function removeItem(arr, item) {
    return arr.filter(i => i !== item);
}

test('removes item from array', () => {
    //Arrange
    const arr = [10, 20, 30, 40] ;
    //Act
    const result = removeItem(arr, 40);
    //Assert
    expected(result).toEqual([10,20,30]); 
});


//5. Check password length
function isValidPassword(password) {
    return password.length >= 6;
}

test('returns true for valid password length', () => {
    //Arrange
    const password = "abcde" ;
    //Act
    const result = isValidPassword("abcde");
    //Assert
    expected(result).toBe(false); 
});


//Stage 3. Create tests

//Function 1
function isValidPassword(password) {
    return password.length >=6 || password.length <=12;
}


//test 1; Positive case

test('returns true for valid password length' , () =>{
    //Arrange
    const input = "ilovecode" ;
    //Act
    const result = isValidPassword("ilovecode") ;
    //Assert
    expected(result).toBe(true); 
});


//test 2; Negative case

test('returns false for invalid password length' , () =>{
    //Arrange
    const input = "mine3" ;
    //Act
    const result = isValidPassword("mine3");
    //Assert
    expected(result).toBe(false); 
});


//test 3; Boundary case

test('returns true for password less than 12 characters,' , () =>{
    //Arrange
    const input = "shallot7" ;
    //Act
    const result = isValidPassword("shallot7");
    //Assert
    expected(result).toBe(true); 
});


//test 4;  Boundary case

test('returns false for password greater that 12 characters' , () =>{
    //Arrange
    const input = "nagabashallot7" ;
    //Act
    const result = isValidPassword("nagabashallot7");
    //Assert
    expected(result).toBe(false); 
});


//test 5;  Boundary case

test('returns false for password with exactly 12 characters' , () =>{
    //Arrange
    const input =  "nagabashalot";
    //Act
    const result = isValidPassword("nagabashalot");
    //Assert
    expected(result).toBe(true); 
});



//Function 2
function containsWord(sentence, word) {
    return sentence.includes(word);
}


//test 1 positive

test('returns true for sentence with the word present' , () =>{
    //Arrange
    const sentence = "I love coding" ;
    //Act
    const result = containsWord(sentence, "coding");
    //Assert
    expected(result).toBe(true); 
});


//test 2 negative

test('returns false for sentence with the word missing' , () =>{
    //Arrange
    const sentence = "My name is Shallot" ;
    //Act
    const result = containsWord(sentence, "nagaba");
    //Assert
    expected(result).toBe(false); 
});


//test 3 boundary

test('returns true for sentence is exactly the word ' , () =>{
    //Arrange
    const sentence = "music" ;
    //Act
    const result = containsWord(sentence, "music");
    //Assert
    expected(result).toBe(true); 
});


//test 4 edge; empty word

test('returns true for empty string' , () =>{
    //Arrange
    const sentence = "Hello" ;
    //Act
    const result = containsWord(sentence, " ");
    //Assert
    expected(result).toBe(true); 
});


//test 5 edge; case sensitive

test('returns false for sentence with case mismatched words' , () =>{
    //Arrange
    const sentence = "Hello my Friend" ;
    //Act
    const result = containsWord(sentence, "friend");
    //Assert
    expected(result).toBe(false); 
});



//Function 3

function addItem(arr, item) {
    arr.push(item);
    return arr;
}


//test 1

test('adds an item to the array' , () =>{
    //Arrange
    const arr = [1, 2, 3] ;
    //Act
    const result = addItem(arr, 4);
    //Assert
    expected(result).toBe([1, 2, 3, 4]); 
});


//test 2

test('adds item to an empty array' , () =>{
    //Arrange
    const arr = [] ;
    //Act
    const result = addItem(arr, 2);
    //Assert
    expected(result).toBe([2]); 
});


//test 3

test('adds a null item to  the array' , () =>{
    //Arrange
    const arr = [2] ;
    //Act
    const result = addItem(arr, null);
    //Assert
    expected(result).toBe([2, null]); 
});


//test 4

test('adds item and arranges the array' , () =>{
    //Arrange
    const arr = [1, 3] ;
    //Act
    const result = addItem(arr, 2);
    //Assert
    expected(result).toBe([1, 2, 3]); 
});


//test 5

test('adds more than 1 item to the array' , () =>{
    //Arrange
    const arr = [1, 2, 3] ;
    //Act
    const result = addItem(arr, (4, 5, 6));
    //Assert
    expected(result).toBe([1, 2, 3, 4, 5, 6]); 
});
