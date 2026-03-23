import { Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import initialCars from './data/cars';
import Home from './pages/Home';
import CarDetails from './pages/CarDetails';
import AddCar from './pages/AddCar';

const STORAGE_KEY = 'lagos-car-rentals-cars';

export default function App() {
  const [cars, setCars] = useState(() => {
    const savedCars = localStorage.getItem(STORAGE_KEY);

    if (savedCars) {
      try {
        return JSON.parse(savedCars);
      } catch {
        return initialCars;
      }
    }

    return initialCars;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cars));
  }, [cars]);

  const addCar = (newCar) => {
    setCars((prevCars) => [
      {
        ...newCar,
        id: Date.now(),
        isNew: true,
        featured: false,
      },
      ...prevCars,
    ]);
  };

  const updateCar = (updatedCar) => {
    setCars((prevCars) =>
      prevCars.map((car) =>
        car.id === updatedCar.id
          ? {
              ...car,
              ...updatedCar,
            }
          : car
      )
    );
  };

  const deleteCar = (carId) => {
    setCars((prevCars) => prevCars.filter((car) => car.id !== carId));
  };

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Home
            cars={cars}
            deleteCar={deleteCar}
          />
        }
      />

      <Route
        path="/car/:id"
        element={
          <CarDetails
            cars={cars}
            deleteCar={deleteCar}
          />
        }
      />

      <Route
        path="/add-car"
        element={
          <AddCar
            addCar={addCar}
            cars={cars}
            isEditMode={false}
          />
        }
      />

      <Route
        path="/edit-car/:id"
        element={
          <AddCar
            addCar={addCar}
            updateCar={updateCar}
            cars={cars}
            isEditMode={true}
          />
        }
      />
    </Routes>
  );
}