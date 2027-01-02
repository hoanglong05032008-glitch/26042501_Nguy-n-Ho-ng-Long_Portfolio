@echo off
setlocal
cd /d "%~dp0"
title Portfolio Cat VNU1001 - Local Preview

echo ================================================
echo       PORTFOLIO CAT VNU1001 - KHOI DONG
echo ================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [LOI] May chua cai Node.js.
  echo Hay cai Node.js ban LTS tu https://nodejs.org/ roi mo lai file nay.
  echo.
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo [LOI] Khong tim thay npm. Hay cai lai Node.js ban LTS.
  echo.
  pause
  exit /b 1
)

echo Dang cai dat/kiem tra cac goi can thiet. Lan dau co the mat vai phut...
call npm install
if errorlevel 1 (
  echo.
  echo [LOI] Cai dat goi chua thanh cong. Hay kiem tra ket noi Internet va thu lai.
  echo Khong dong cua so nay de xem thong bao loi.
  pause
  exit /b 1
)

echo.
echo Dang khoi dong website. Trinh duyet se tu mo neu duoc ho tro.
echo Dia chi du kien: http://localhost:5173/
echo Nhan Ctrl+C trong cua so nay de dung website.
echo.
call npm run dev -- --host 127.0.0.1 --open
pause
