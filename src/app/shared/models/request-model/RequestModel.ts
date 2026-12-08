export class RequestModel {
  id: string = '';
  version: string = '';
  requesttime: string = '';
  metadata: any = {};
  request: any;

  constructor(request: any) {
    this.request = request; // Actual request payload
  }

}
