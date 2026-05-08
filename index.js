/**
 * Prepends 'done - ' to each todo description using forEach.
 * @param {string[]} todos - An array of todo descriptions.
 * @returns {string[]} - A new array with modified descriptions.
 */
function markAsDone(todos) {
  const modifiedTodos = [];

  // Use forEach to iterate and push to the new array
  todos.forEach(function(todo) {
    modifiedTodos.push('done - ' + todo);
  });

  return modifiedTodos;
}

// Example usage:
const myTasks = ['walk the dog', 'clean the kitchen'];
const result = markAsDone(myTasks);

console.log(result); 
// Output: ['done - walk the dog', 'done - clean the kitchen']
