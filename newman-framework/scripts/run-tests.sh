#!/bin/bash

# Скрипт для запуску Newman тестів
# Використання: ./run-tests.sh [collection] [environment] [reporter]

COLLECTION=${1:-"collections/petstore.collection.json"}
ENVIRONMENT=${2:-""}
REPORTER=${3:-"cli"}

echo "Running Newman tests..."
echo "Collection: $COLLECTION"
echo "Environment: $ENVIRONMENT"
echo "Reporter: $REPORTER"

if [ -z "$ENVIRONMENT" ]; then
    if [ "$REPORTER" == "html" ]; then
        newman run "$COLLECTION" -r htmlextra --reporter-htmlextra-export reports/report.html
    elif [ "$REPORTER" == "allure" ]; then
        newman run "$COLLECTION" -r allure --reporter-allure-export allure-results
    else
        newman run "$COLLECTION"
    fi
else
    if [ "$REPORTER" == "html" ]; then
        newman run "$COLLECTION" -e "$ENVIRONMENT" -r htmlextra --reporter-htmlextra-export reports/report.html
    elif [ "$REPORTER" == "allure" ]; then
        newman run "$COLLECTION" -e "$ENVIRONMENT" -r allure --reporter-allure-export allure-results
    else
        newman run "$COLLECTION" -e "$ENVIRONMENT"
    fi
fi

echo "Tests completed!"

