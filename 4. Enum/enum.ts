//enum
enum Status {
    pending ,
    inProgress,
    completed = 100   
}
const taskStatus: Status = Status.pending;
console.log(taskStatus);

