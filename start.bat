@echo off
echo ⚡ Starting QuizMaster...
echo.

echo 🚀 Starting Spring Boot backend...
start "QuizMaster Backend" cmd /k "cd backend && mvn spring-boot:run"

echo ⏳ Waiting 20 seconds for backend to initialize...
timeout /t 20 /nobreak >nul

echo 🎨 Starting React frontend...
start "QuizMaster Frontend" cmd /k "cd frontend && npm install && npm run dev"

echo.
echo ✅ QuizMaster is starting!
echo    Frontend: http://localhost:5173
echo    Backend:  http://localhost:8080
echo    H2 Console: http://localhost:8080/h2-console
echo.
pause
