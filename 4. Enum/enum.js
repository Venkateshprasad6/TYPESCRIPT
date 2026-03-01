//enum
var Status;
(function (Status) {
    Status[Status["pending"] = 0] = "pending";
    Status[Status["inProgress"] = 1] = "inProgress";
    Status[Status["completed"] = 100] = "completed";
})(Status || (Status = {}));
var taskStatus = Status.pending;
console.log(taskStatus);
