export const getAllMovies = (req, res) => {
  try {
    res.send("Get all movies");
  } catch (error) {
    console.log(error);
  }
};

export const createMovie = (req, res) => {
  try {
    res.send("Create a movie");
  } catch (error) {
    console.log(error);
  }
};

export const updateMovie = (req, res) => {
  try {
    res.send("Update a movie");
  } catch (error) {
    console.log(error);
  }
};

export const deleteMovie = (req, res) => {
  try {
    res.send("Delete a movie");
  } catch (error) {
    console.log(error);
  }
};
