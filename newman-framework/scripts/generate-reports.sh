#!/bin/bash

# Скрипт для генерації звітів
# Використання: ./generate-reports.sh [type]

REPORT_TYPE=${1:-"allure"}

echo "Generating reports..."
echo "Report type: $REPORT_TYPE"

if [ "$REPORT_TYPE" == "allure" ]; then
    if [ -d "allure-results" ]; then
        echo "Generating Allure report..."
        allure generate allure-results --clean -o allure-report
        echo "Allure report generated in allure-report/"
        echo "To view the report, run: allure serve allure-results"
    else
        echo "Error: allure-results directory not found. Run tests first with allure reporter."
        exit 1
    fi
elif [ "$REPORT_TYPE" == "html" ]; then
    echo "HTML reports are generated automatically during test execution."
    echo "Check the reports/ directory for HTML reports."
else
    echo "Unknown report type: $REPORT_TYPE"
    echo "Available types: allure, html"
    exit 1
fi

echo "Report generation completed!"

