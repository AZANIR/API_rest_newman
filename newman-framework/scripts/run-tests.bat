@echo off
REM Скрипт для запуску Newman тестів (Windows)
REM Використання: run-tests.bat [collection] [environment] [reporter]

set COLLECTION=%1
if "%COLLECTION%"=="" set COLLECTION=collections\petstore.collection.json

set ENVIRONMENT=%2
set REPORTER=%3
if "%REPORTER%"=="" set REPORTER=cli

echo Running Newman tests...
echo Collection: %COLLECTION%
echo Environment: %ENVIRONMENT%
echo Reporter: %REPORTER%

if "%ENVIRONMENT%"=="" (
    if "%REPORTER%"=="html" (
        newman run "%COLLECTION%" -r htmlextra --reporter-htmlextra-export reports\report.html
    ) else if "%REPORTER%"=="allure" (
        newman run "%COLLECTION%" -r allure --reporter-allure-export allure-results
    ) else (
        newman run "%COLLECTION%"
    )
) else (
    if "%REPORTER%"=="html" (
        newman run "%COLLECTION%" -e "%ENVIRONMENT%" -r htmlextra --reporter-htmlextra-export reports\report.html
    ) else if "%REPORTER%"=="allure" (
        newman run "%COLLECTION%" -e "%ENVIRONMENT%" -r allure --reporter-allure-export allure-results
    ) else (
        newman run "%COLLECTION%" -e "%ENVIRONMENT%"
    )
)

echo Tests completed!

