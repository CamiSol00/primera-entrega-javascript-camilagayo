let saldo = 10000; // saldo inicial
const movimientos = []; // donde se guardan los depósitos y retiros

function depositar(cantidad) {
      if (typeof cantidad === "string") {
    cantidad = cantidad.replace(/\$/g, "").replace(/\./g, "").trim();
    cantidad = Number(cantidad);
  }
  if (isNaN(cantidad) || cantidad <= 0) {
    alert("La cantidad debe ser mayor a 0 y un número válido.");
    return;
  }
  saldo += cantidad;
  movimientos.push(`Depósito: $${cantidad}`);
  alert(`Se depositaron $${cantidad}. Saldo actual: $${saldo}`);
}

function retirar(cantidad) {
  if (typeof cantidad === "string") {
    cantidad = cantidad.replace(/\$/g, "").replace(/\./g, "").trim();
    cantidad = Number(cantidad);
  }

  if (isNaN(cantidad) || cantidad <= 0) {
    alert("La cantidad debe ser mayor a 0 y un número válido.");
    return false;
  }

  if (cantidad > saldo) {
    alert("No hay saldo suficiente.");
    return false;
  }

  saldo -= cantidad;
  movimientos.push(`Retiro: $${cantidad}`);
  alert(`Se retiraron $${cantidad}. Saldo actual: $${saldo}`);
  return true;
}

function mostrarSaldo() {
  alert(`Tu saldo actual es: $${saldo}`);
}

function mostrarMovimientos() {
  if (movimientos.length === 0) {
    alert("No hay movimientos registrados.");
  } else {
    let lista = "=== Movimientos ===\n";
    for (let i = 0; i < movimientos.length; i++) {
      lista += `${i + 1}. ${movimientos[i]}\n`;
    }
    alert(lista);
  }
}

let opcion = "";

while (opcion !== "5") {
  opcion = prompt(
    "Bienvenido al Cajero Automático\n" +
    "1 - Depositar dinero\n" +
    "2 - Retirar dinero\n" +
    "3 - Ver saldo\n" +
    "4 - Ver movimientos\n" +
    "5 - Salir\n\n" +
    "Ingresá el número de la opción:"
  );

  if (opcion === null) {
    const salirConfirm = confirm("¿Querés salir del cajero?");
    if (salirConfirm) {
      opcion = "5";
    } else {
      continue;
    }
  }

  switch (opcion) {
    case "1":
      const depositoInput = prompt("Ingresá la cantidad a depositar:");
    depositar(depositoInput);
      break;

    case "2":
      const retiroInput = prompt("Ingresá la cantidad a retirar:");
    retirar(retiroInput);
      break;

    case "3":
      alert(`Saldo actual: $${saldo}`);
      break;

    case "4":
    mostrarMovimientos()    
      break;

    case "5":
      alert("¡Gracias por usar el cajero automático!");
      break;

    default:
      alert("Opción inválida. Ingresá un número del 1 al 5.");
  }
}

