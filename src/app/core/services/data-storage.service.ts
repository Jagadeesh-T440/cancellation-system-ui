import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { RequestModel } from '../../shared/models/request-model/RequestModel';
import { ConfigService } from './config.service';
import * as appConstants from '../../app.constants';
@Injectable({
  providedIn: 'root',
})
export class DataStorageService {
  /**
   * @description Creates an instance of DataStorageService.
   * @see HttpClient
   * @param {HttpClient} httpClient
   * @param {ConfigService} configService
   * @memberof DataStorageService
   */

  private BASE_URL: string = '';
  private CANCEL_URL : string ='';

  constructor(
    private httpClient: HttpClient,
    private configService: ConfigService
  ) {
    this.BASE_URL = configService.getConfig()['BASE_URL'];
    this.CANCEL_URL = configService.getConfig()['CANCEL_URL'];
  }

  userLogin(userName: string, password: string) {

    const url = this.BASE_URL + this.CANCEL_URL + appConstants.APPEND_URL.auth;

    const req = {
      userName: userName,
      password: password,
    };
    const obj = new RequestModel(req);
    return this.httpClient.post(url, obj);
  }

  //method to retrieve demographic data from idrepo
  fetchDemographicData(registrationId: string){
    const url =
      this.BASE_URL + this.CANCEL_URL +
      appConstants.APPEND_URL.applications +
      'demographics/'+
      registrationId;

    return this.httpClient.get(url, {
      withCredentials: true,
    });
  }

}
