let employeeCache = [];

$(document).ready(function () {
    loadEmployees();
});

function loadEmployees() {
    $.ajax({
        url: `${AppConfg.apiBaseUrl}/getAllEmployees`,
        type: "GET",
        headers: authHeader(),
        success: function (res) {
            employeeCache = res.data;
            let rows = "";

            $.each(res.data, function (i, emp) {
                rows += `
                <tr>
                    <td>${emp.firstName} ${emp.middleName ?? ""} ${emp.lastName}</td>
                    <td>${emp.position}</td>
                    <td>${emp.email}</td>
                    <td>${emp.birthDate.split('T')[0]}</td>
                    <td>
                        <button class="btn btn-sm btn-info" onclick="viewEmployee(${emp.employeeId})">View</button>
                        <button class="btn btn-sm btn-warning" onclick="editEmployee(${emp.employeeId})">Edit</button>
                        <button class="btn btn-sm btn-danger" onclick="deleteEmployee(${emp.employeeId})">Delete</button>
                    </td>
                </tr>`;
            });

            $("#employeeTableBody").html(rows);
        },
        error: handleError
    });
}

function saveEmployee() { 

    const employee = {
        firstName: $("#createFirstName").val(),
        middleName: $("#createMiddleName").val(),
        lastName: $("#createLastName").val(),
        position: $("#createPosition").val(),
        email: $("#createEmail").val(),
        birthDate: $("#createBirthDate").val(),
    };


    $.ajax({
        url: `${AppConfg.apiBaseUrl}/createEmployee`,
        type: "POST",
        headers: authHeader(),
        contentType: "application/json",
        data: JSON.stringify(employee),
        success: function () {
            $("#createEmployeeModal").modal("hide");
            $("#createFirstName").val("");
            $("#createMiddleName").val("");
            $("#createLastName").val("");
            $("#createPosition").val("");
            $("#createEmail").val("");
            $("#createBirthDate").val("")
            loadEmployees();
        },
        error: handleError
    });
}

function updateEmployee() {
    const id = $("#editEmployeeId").val();

    const employee = {
        firstName: $("#editFirstName").val(),
        middleName: $("#editMiddleName").val(),
        lastName: $("#editLastName").val(),
        position: $("#editPosition").val(),
        email: $("#editEmail").val(),
        birthDate: $("#editBirthDate").val(),
    };

    $.ajax({
        url: `${AppConfg.apiBaseUrl}/updateEmployee?employeeId=${id}`,
        type: "PUT",
        headers: authHeader(),
        contentType: "application/json",
        data: JSON.stringify(employee),
        success: function () {
            $("#editEmployeeModal").modal("hide");
            $("#editEmployeeId").val("");
            $("#editFirstName").val("");
            $("#editMiddleName").val("");
            $("#editLastName").val("");
            $("#editPosition").val("");
            $("#editEmail").val("");
            $("#editBirthDate").val("");
            loadEmployees();
        },
        error: handleError
    });
}

function viewEmployee(id) {
    const emp = employeeCache.find(e => e.employeeId === id);
    if (!emp) return;

    $("#viewName").text(`${emp.firstName} ${emp.middleName ?? ""} ${emp.lastName}`);
    $("#viewPosition").text(emp.position);
    $("#viewEmail").text(emp.email);
    $("#viewBirthDate").text(emp.birthDate.split('T')[0]);

    $("#viewEmployeeModal").modal("show");
}

function editEmployee(id) {
    const emp = employeeCache.find(e => e.employeeId === id);
    if (!emp) return;

    $("#editEmployeeId").val(emp.employeeId);
    $("#editFirstName").val(emp.firstName);
    $("#editMiddleName").val(emp.middleName);
    $("#editLastName").val(emp.lastName);
    $("#editPosition").val(emp.position);
    $("#editEmail").val(emp.email);
    $("#editBirthDate").val(emp.birthDate.split('T')[0]);

    $("#editEmployeeModal").modal("show");
}

function deleteEmployee(id) {
    if (!confirm("Are you sure you want to delete this employee?")) return;

    $.ajax({
        url: `${AppConfg.apiBaseUrl}/deleteEmployee?employeeId=${id}`,
        type: "PUT",
        headers: authHeader(),
        success: function () {
            loadEmployees();
        },
        error: handleError
    });
}

function clearForm() {
    $("#employeeId").val("");
    $("#employeeModal input").val("");
}

function authHeader() {
    return AppConfg.jwtToken
        ? { "Authorization": "Bearer " + AppConfg.jwtToken }
        : {};
}

function handleError(err) {
    console.error(err);
    alert(err.responseJSON?.message ?? "Unexpected error occurred");
}
