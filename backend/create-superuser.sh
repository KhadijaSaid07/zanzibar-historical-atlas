#!/usr/bin/env bash
set -e

if [ "$#" -ge 3 ]; then
  SU_NAME="$1"
  SU_EMAIL="$2"
  SU_PASSWORD="$3"
else
  read -r -p "Full Name: " SU_NAME
  read -r -p "Email: " SU_EMAIL
  read -r -s -p "Password (min 6 chars): " SU_PASSWORD
  echo ""
fi

SU_NAME="$SU_NAME" SU_EMAIL="$SU_EMAIL" SU_PASSWORD="$SU_PASSWORD" \
  mvn spring-boot:run -Dspring-boot.run.arguments="--spring.main.web-application-type=none --create-superuser"
