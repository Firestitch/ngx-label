import { NgModule } from '@angular/core';

import { FsLabelFieldComponent } from './components/label-field/label-field.component';
import { FsLabelFieldsComponent } from './components/label-fields/label-fields.component';
import { FsLabelMessageComponent } from './components/label-message/label-message.component';
import { FsLabelComponent } from './components/label/label.component';


@NgModule({
  imports: [
    FsLabelComponent,
    FsLabelFieldComponent,
    FsLabelFieldsComponent,
    FsLabelMessageComponent,
  ],
  exports: [
    FsLabelComponent,
    FsLabelFieldComponent,
    FsLabelFieldsComponent,
    FsLabelMessageComponent,
  ],
})
export class FsLabelModule {}
