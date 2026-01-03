// User service with intentional issues for code review

function getUserById(id) {
  // No input validation - Gemini should catch this
  const user = database.query("SELECT * FROM users WHERE id = " + id);
  return user;
}

async function createUser(username, password) {
  // Storing password in plain text - security issue
  const user = {
    username: username,
    password: password,
    created_at: new Date()
  };

  // No error handling
  await database.insert('users', user);

  return user;
}

function deleteUser(userId) {
  // Missing await on async operation
  database.delete('users', userId);
  console.log('User deleted');
}

// Unused function
function debugFunction() {
  console.log('Debug info');
}

module.exports = {
  getUserById,
  createUser,
  deleteUser
};
