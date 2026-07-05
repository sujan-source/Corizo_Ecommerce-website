@echo off
set MONGO_BIN="C:\Program Files\MongoDB\Server\8.2\bin\mongod.exe"
set DB_PATH=%~dp0mongo-data

if not exist %DB_PATH% mkdir %DB_PATH%

echo Starting MongoDB for E-commerce on port 2000...
echo Database path: %DB_PATH%
echo Compass connection: mongodb://localhost:2000/ecommerce
echo.

%MONGO_BIN% --port 2000 --dbpath %DB_PATH%
