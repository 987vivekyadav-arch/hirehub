import NotificationModel from "../server/notifications.js"

function createNotification(userid,sender,type,message,relatedid){

  return NotificationModel.create({

    userid:userid,
    sender:sender,
    type:type,
    message:message,
    relatedid:relatedid

  })

}

export default createNotification