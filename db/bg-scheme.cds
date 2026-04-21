using cuid from '@sap/cds/common';

namespace bg;

entity BoardGames : cuid {

  name            : String(120);
  price           : Decimal(15, 2);
  players         : String(20);
  playTimeMinutes : Integer;
  ageRating       : String(10);
}

entity Files : cuid {
  filename : String(260);
  fileType : String      @core.IsMediaType;
  content  : LargeBinary @Core.MediaType                  : fileType
                        @Core.AcceptableMediaTypes        :['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ]
                         @Core.ContentDisposition.Filename: filename;

}
