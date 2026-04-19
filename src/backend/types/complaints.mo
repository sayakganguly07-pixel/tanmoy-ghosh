import Common "common";

module {
  public type Complaint = {
    id : Common.SubmissionId;
    name : Text;
    contact : Text;
    subject : Text;
    description : Text;
    timestamp : Common.Timestamp;
  };
};
