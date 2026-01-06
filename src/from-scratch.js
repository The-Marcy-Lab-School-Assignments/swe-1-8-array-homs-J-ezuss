// find
const getUserById = (users, id) => {
  return users.find((user) => user.id === id);
};

// findIndex
const getIndexOfApple = (foods) => {
  return foods.findIndex((food) => food.name === 'apple');
};

// reduce
const getSquaredTotal = (numbers) => {
  return numbers.reduce((square, num) => square + num * num, 0);
};

// every
const hasOnlyEvenNumbers = (nums) => {
  if (nums.length === 0) {
    return false;
  }
  return nums.every((number) => number % 2 === 0);
};

// some
const anyGreaterThan10 = (numbers) => {
  return numbers.some((num) => num > 10);
};

const roundAll = (numbers) => {
  return numbers.map((num) => Math.round(num));
};

const onlyStrings = (arr) => {
  return arr.filter((item) => typeof item === 'string');
};

const stringsToLength = (arr) => {
  return arr.map((str) => str.length);
};

const totalGreaterThanGiven = (arr, number) => {
  const sum = arr.reduce((total, n) => total + n, 0);
  return sum > number;
};

const numberOfLongWords = (words) => {
  return words.filter((word) => word.length > 4).length;
};

const numberOfCharacters = (str) => {
  const result = {};

  for (let char of str) {
    if (!result[char]) {
      result[char] = 1;
    } else {
      result[char]++;
    }
  }

  return result;
};

const removeJerkFromCompany = (company) => {
  const index = company.findIndex((person) => person.personality === 'jerk');
  if (index !== -1) {
    company.splice(index, 1);
  }
};

const chosenCoordinates = (coords, target) => {
  return coords.find((pair) => pair[0] + pair[1] === target);
};

// Sorting Functions
const sortWords = (words) => {
  return [...words].sort();
};

const sortNumbers = (nums) => {
  return [...nums].sort((a, b) => a - b);
};

const sortNumbersBetter = (nums, isDescending = false) => {
  return [...nums].sort((a, b) => {
    return isDescending ? b - a : a - b;
  });
};

const sortUsersByOrder = (users) => {
  return [...users].sort((a, b) => a.order - b.order);
};

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
